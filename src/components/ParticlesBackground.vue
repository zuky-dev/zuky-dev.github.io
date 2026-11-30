<template>
	<vue-particles id="particles" class="particles" :options="options" />
</template>

<style lang="scss" scoped>
.particles {
	width: 100%;
	height: 100vh;
}
</style>

<script setup>
const props = defineProps({
	color: {
		type: String,
		default: '#dedede',
	},
});

// Same look as the old vue-particles defaults, translated to tsParticles options
const options = {
	fullScreen: { enable: false },
	detectRetina: true,
	particles: {
		number: {
			value: 80,
			// particles.js "value_area: 800" = 800 000 px²
			density: { enable: true, width: 1000, height: 800 },
		},
		paint: {
			color: { value: props.color },
		},
		shape: { type: 'circle' },
		opacity: { value: 0.7 },
		size: { value: { min: 0.5, max: 4 } },
		links: {
			enable: true,
			distance: 150,
			color: '#dedede',
			opacity: 0.4,
			width: 1,
		},
		move: {
			enable: true,
			speed: 3,
			direction: 'none',
			random: false,
			straight: false,
			outModes: 'out',
		},
	},
	interactivity: {
		detectsOn: 'canvas',
		events: {
			onHover: { enable: true, mode: 'grab' },
			onClick: { enable: true, mode: 'push' },
		},
		modes: {
			grab: { distance: 140, links: { opacity: 1 } },
			push: { quantity: 4 },
		},
	},
};
</script>
