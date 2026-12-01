<template>
	<div
		ref="scroller"
		class="fadeScrollArea"
		:style="{ '--scrollbar-width': `${scrollbarWidth}px` }"
	>
		<slot />
	</div>
</template>

<style lang="scss" scoped>
// Page content scrolls in here instead of the document, so the mask below stays pinned
// to the viewport: content fades out under the header and footer, while the ripple
// background behind it (and the bars themselves) stay fully visible.
.fadeScrollArea {
	// Header bar (logo, menu icon) ends 3rem from the top, footer text 3rem from the bottom
	--fade-top: 3rem;
	--fade-bottom: 3rem;

	position: fixed;
	inset: 0;
	overflow-x: hidden;
	overflow-y: auto;
	// Keeps the scrollbar width constant, so it only has to be measured on resize
	scrollbar-gutter: stable;

	// Layer 1 fades the content at the edges (eased, alpha = t², so content under the
	// bars is mostly see-through), layer 2 keeps the scrollbar unfaded
	mask-image: linear-gradient(
			to bottom,
			rgb(0 0 0 / 0) 0,
			rgb(0 0 0 / 0.06) calc(var(--fade-top) * 0.25),
			rgb(0 0 0 / 0.25) calc(var(--fade-top) * 0.5),
			rgb(0 0 0 / 0.56) calc(var(--fade-top) * 0.75),
			#000 var(--fade-top),
			#000 calc(100% - var(--fade-bottom)),
			rgb(0 0 0 / 0.56) calc(100% - var(--fade-bottom) * 0.75),
			rgb(0 0 0 / 0.25) calc(100% - var(--fade-bottom) * 0.5),
			rgb(0 0 0 / 0.06) calc(100% - var(--fade-bottom) * 0.25),
			rgb(0 0 0 / 0) 100%
		),
		linear-gradient(#000, #000);
	mask-size: 100% 100%, var(--scrollbar-width) 100%;
	mask-position: 0 0, right top;
	mask-repeat: no-repeat;
}
</style>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";

const scroller = ref(null);
const scrollbarWidth = ref(0);

// 0 for overlay scrollbars (mobile, macOS), ~15-17px for classic ones (Windows)
function measureScrollbar() {
	scrollbarWidth.value = scroller.value.offsetWidth - scroller.value.clientWidth;
}

onMounted(() => {
	measureScrollbar();
	window.addEventListener("resize", measureScrollbar);
});

onBeforeUnmount(() => {
	window.removeEventListener("resize", measureScrollbar);
});
</script>
