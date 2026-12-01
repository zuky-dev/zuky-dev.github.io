<template>
	<canvas ref="canvas" class="rippleGrid" aria-hidden="true"></canvas>
</template>

<style lang="scss" scoped>
.rippleGrid {
	position: fixed;
	inset: 0;
	width: 100%;
	height: 100%;
	// Above the page background, below all content
	z-index: -1;
	pointer-events: none;
	transition: none;
}
</style>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";

const props = defineProps({
	color: {
		type: String,
		default: "#181818",
	},
	cellSize: {
		type: Number,
		default: 56,
	},
	lineOpacity: {
		type: Number,
		default: 0.06,
	},
	highlightOpacity: {
		type: Number,
		default: 0.1,
	},
});

// Ripple timing taken from Aceternity's "Background Ripple Effect"
const RIPPLE_DELAY_PER_CELL = 55; // ms
const RIPPLE_BASE_DURATION = 200; // ms
const RIPPLE_DURATION_PER_CELL = 80; // ms
// The ripple fades as exp(-distance / RIPPLE_FALLOFF) so it doesn't flash across the whole screen
const RIPPLE_FALLOFF = 12; // cells
const RIPPLE_MAX_DISTANCE = RIPPLE_FALLOFF * Math.log(50); // past this it's under 2 % strength
const RIPPLE_LIFETIME =
	RIPPLE_MAX_DISTANCE * (RIPPLE_DELAY_PER_CELL + RIPPLE_DURATION_PER_CELL) +
	RIPPLE_BASE_DURATION;
const HOVER_FADE = 600; // ms

const canvas = ref(null);
let ctx = null;
let width = 0;
let height = 0;
let cols = 0;
let rows = 0;
let offsetX = 0;
let offsetY = 0;
let intensity = new Float32Array(0); // per-cell highlight, 0..1
let hoveredCell = -1;
const fadingCells = new Map(); // cell index -> time the pointer left it
let ripples = []; // { row, col, start }
let frame = 0;
let reducedMotion = false;

function resize() {
	const dpr = window.devicePixelRatio || 1;
	width = window.innerWidth;
	height = window.innerHeight;
	canvas.value.width = Math.round(width * dpr);
	canvas.value.height = Math.round(height * dpr);
	ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

	// One extra column/row so the grid is centred with partial cells on both edges
	cols = Math.ceil(width / props.cellSize) + 1;
	rows = Math.ceil(height / props.cellSize) + 1;
	offsetX = Math.round((width - cols * props.cellSize) / 2);
	offsetY = Math.round((height - rows * props.cellSize) / 2);
	intensity = new Float32Array(cols * rows);
	hoveredCell = -1;
	fadingCells.clear();

	cancelAnimationFrame(frame);
	frame = 0;
	tick(performance.now());
}

function cellAt(x, y) {
	const col = Math.floor((x - offsetX) / props.cellSize);
	const row = Math.floor((y - offsetY) / props.cellSize);
	if (col < 0 || row < 0 || col >= cols || row >= rows) return -1;
	return row * cols + col;
}

function setHoveredCell(cell) {
	if (cell === hoveredCell) return;
	if (hoveredCell !== -1 && !reducedMotion) {
		fadingCells.set(hoveredCell, performance.now());
	}
	fadingCells.delete(cell);
	hoveredCell = cell;
	schedule();
}

// Listening on window, because the content covers most of the background
function onPointerMove(e) {
	setHoveredCell(cellAt(e.clientX, e.clientY));
}

function onPointerOut(e) {
	if (!e.relatedTarget) setHoveredCell(-1); // pointer left the window
}

function onPointerDown(e) {
	if (reducedMotion || !e.isPrimary || e.button !== 0) return;
	const cell = cellAt(e.clientX, e.clientY);
	if (cell === -1) return;
	ripples.push({
		row: Math.floor(cell / cols),
		col: cell % cols,
		start: performance.now(),
	});
	schedule();
}

// Draws one frame, returns true while something is still animating
function draw(now) {
	const size = props.cellSize;
	ctx.clearRect(0, 0, width, height);

	ctx.globalAlpha = props.lineOpacity;
	ctx.strokeStyle = props.color;
	ctx.lineWidth = 1;
	ctx.beginPath();
	for (let col = 0; col <= cols; col++) {
		const x = offsetX + col * size + 0.5;
		ctx.moveTo(x, 0);
		ctx.lineTo(x, height);
	}
	for (let row = 0; row <= rows; row++) {
		const y = offsetY + row * size + 0.5;
		ctx.moveTo(0, y);
		ctx.lineTo(width, y);
	}
	ctx.stroke();

	intensity.fill(0);

	if (hoveredCell !== -1) intensity[hoveredCell] = 1;
	for (const [cell, leftAt] of fadingCells) {
		const value = 1 - (now - leftAt) / HOVER_FADE;
		if (value <= 0) fadingCells.delete(cell);
		else intensity[cell] = Math.max(intensity[cell], value);
	}

	ripples = ripples.filter((ripple) => now - ripple.start < RIPPLE_LIFETIME);
	for (const ripple of ripples) {
		const elapsed = now - ripple.start;
		for (let row = 0; row < rows; row++) {
			for (let col = 0; col < cols; col++) {
				const distance = Math.hypot(row - ripple.row, col - ripple.col);
				if (distance > RIPPLE_MAX_DISTANCE) continue;
				const local = elapsed - distance * RIPPLE_DELAY_PER_CELL;
				const duration =
					RIPPLE_BASE_DURATION + distance * RIPPLE_DURATION_PER_CELL;
				if (local < 0 || local > duration) continue;
				const value =
					Math.sin((Math.PI * local) / duration) *
					Math.exp(-distance / RIPPLE_FALLOFF);
				const i = row * cols + col;
				intensity[i] = Math.min(1, intensity[i] + value);
			}
		}
	}

	ctx.fillStyle = props.color;
	for (let i = 0; i < intensity.length; i++) {
		if (intensity[i] < 0.01) continue;
		const col = i % cols;
		const row = (i - col) / cols;
		ctx.globalAlpha = intensity[i] * props.highlightOpacity;
		ctx.fillRect(
			offsetX + col * size + 1,
			offsetY + row * size + 1,
			size - 1,
			size - 1
		);
	}
	ctx.globalAlpha = 1;

	return ripples.length > 0 || fadingCells.size > 0;
}

// Only keeps requestAnimationFrame running while something animates
function tick(now) {
	frame = 0;
	if (draw(now)) frame = requestAnimationFrame(tick);
}

function schedule() {
	if (!frame) frame = requestAnimationFrame(tick);
}

onMounted(() => {
	ctx = canvas.value.getContext("2d");
	reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	resize();
	window.addEventListener("resize", resize);
	window.addEventListener("pointermove", onPointerMove, { passive: true });
	window.addEventListener("pointerout", onPointerOut, { passive: true });
	window.addEventListener("pointerdown", onPointerDown, { passive: true });
});

onBeforeUnmount(() => {
	window.removeEventListener("resize", resize);
	window.removeEventListener("pointermove", onPointerMove);
	window.removeEventListener("pointerout", onPointerOut);
	window.removeEventListener("pointerdown", onPointerDown);
	cancelAnimationFrame(frame);
});
</script>
