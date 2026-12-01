<template>
	<div class="portfolioEntry col-12 col-md-4 col-lg-3 p-0 m-0">
		<img
			v-bind:src="'/assets/img/' + project.previewImage"
			alt=""
			class="p-0 m-0"
		/>
		<div class="cover p-4">
			<h2 class="d-block mb-0">{{ project.title }}</h2>
			<hr />
			<div class="d-flex justify-content-center flex-wrap technologies">
				<i
					v-for="(item, index) in project.technologiesDevicons"
					:key="index"
					v-bind:class="'devicon-' + item + '-plain'"
					class="m-1"
				></i>
			</div>
			<div class="mt-1">
				<router-link
					:to="'/portfolio/' + project.slug"
					class="button button-inverted p-2"
				>
					About</router-link
				>
				<a
					v-if="project.github != null"
					:href="project.github"
					class="button button-inverted p-2"
					>Github</a
				>
				<a
					v-if="project.web != null"
					:href="project.web"
					class="button button-inverted p-2"
					>Web</a
				>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.portfolioEntry {
	position: relative;
	overflow: hidden;

	img {
		height: 250px;
		width: 100%;
		object-fit: cover;
		object-position: top center;
		transform-origin: top center;

		// lg and up (Bootstrap media-breakpoint-up(lg)); md and smaller stay fully opaque
		@media (min-width: 992px) {
			opacity: 0.9;
		}
	}

	.cover {
		text-align: center;
		color: #eaeaea;
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background: rgba(#181818, 0);
		transform: translateX(-130%);
	}

	&:hover {
		cursor: pointer;

		img {
			transform: scale(1.3);
		}

		.cover {
			background: rgba(#181818, 0.7);
			transform: translateX(0%);
		}
	}

	h2 {
		font-size: 1.3rem;
	}

	.technologies {
		font-size: 1.3rem;
	}
}
</style>

<script setup>
import { ref } from "vue";

defineProps({
	project: Object,
});

const active = ref("");

function setActive() {
	active.value = active.value === "active" ? "" : "active";
}
</script>