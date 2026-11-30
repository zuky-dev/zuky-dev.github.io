<template>
	<main v-if="$route.path != '/' && $route.path != '/error'">
		<particles-background color="#181818" />
		<site-header />
		<router-view v-slot="{ Component }">
			<transition name="slide">
				<component :is="Component" />
			</transition>
		</router-view>
		<site-footer />
	</main>
	<main v-else>
		<particles-background color="#181818" />
		<router-view v-slot="{ Component }">
			<transition name="slide">
				<component :is="Component" />
			</transition>
		</router-view>
		<site-footer />
	</main>
</template>

<style lang="scss">
/* .slide-enter-from defines the starting state for entering */
/* .slide-leave-to defines the ending state for leaving */
.slide-enter-from {
	transform: translateY(-100%);
	opacity: 0;
}
.slide-leave-to {
	transform: translateY(100%);
	opacity: 0;
}

main {
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	min-height: 100vh;
}

.button {
	font-family: "montserrat";
	text-transform: lowercase;
	border: 2px solid #181818;
	color: #181818;
	width: 100%;
	position: relative;
	overflow: hidden;
	isolation: isolate;

	&::after {
		content: "";
		z-index: -1;
		position: absolute;
		top: 0;
		bottom: 0;
		left: 0;
		right: 0;
		background: #181818;
		transform: translateX(-150%) skew(30deg);
	}

	&:hover {
		color: #eaeaea;

		&::after {
			transform: translateX(-20%) skew(30deg);
		}
	}

	&.button-inverted {
		border-color: #eaeaea;
		color: #eaeaea;
		&::after {
			background: #eaeaea;
		}
		&:hover {
			color: #181818;
		}
	}
}
</style>

<script setup>
import ParticlesBackground from "./components/ParticlesBackground.vue";
import SiteHeader from "./components/Header.vue";
import SiteFooter from "./components/Footer.vue";
</script>
