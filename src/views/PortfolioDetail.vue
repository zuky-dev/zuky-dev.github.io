<template>
	<div
		id="projectDetail"
		class="d-flex flex-column justify-content-center align-items-center"
	>
		<div class="container">
			<div id="info" class="row mx-4 my-5">
				<div class="col-12 col-md-4 p-0 detailSide order-2 order-md-1">
					<img
						class="detailSideImg"
						v-bind:src="'/assets/img/' + detail.previewImage"
						:alt="detail.title"
					/>
					<div class="mt-2 px-5">
						<a
							v-if="detail.github != null"
							:href="detail.github"
							class="button my-2 p-2 text-center"
							>Github</a
						>
						<a
							v-if="detail.web != null"
							:href="detail.web"
							class="button my-2 p-2 text-center"
							>Web</a
						>
						<router-link
							to="/portfolio"
							class="button my-2 p-2 text-center"
						>
							Back to projects</router-link
						>
					</div>
				</div>
				<div class="col-12 col-md-8 p-4 order-1 order-md-2">
					<h1 class="pb-2">{{ detail.title }}</h1>
					<div class="d-flex flex-wrap">
						<span
							v-for="(category, index) in detail.categories"
							:key="index"
							class="py-2 px-3 m-1 badge"
							>{{ category }}</span
						>
					</div>
					<div class="px-1 my-5" v-html="detail.description"></div>
					<div class="d-flex flex-wrap technologies">
						<i
							v-for="(item, index) in detail.technologiesDevicons"
							:key="index"
							v-bind:class="'devicon-' + item + '-plain'"
							class="m-1"
						></i>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
#projectDetail {
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	min-height: 100vh;

	#info {
		background: #eaeaea;
		color: #181818;
		font-family: "montserrat";

		// lg and up (Bootstrap media-breakpoint-up(lg)); md and smaller stay fully opaque
		@media (min-width: 992px) {
			background: rgba(#eaeaea, 0.7);
		}

		h1 {
			font-weight: bolder;
			text-transform: uppercase;
		}

		.detailSide {
			.detailSideImg {
				width: 100%;
				height: auto;
				min-height: 200px;
				object-fit: cover;
			}
		}
		.technologies {
			font-size: 2rem;
		}
		.badge {
			background: #181818;
			color: #eaeaea;
		}
	}
}
</style>

<script setup>
import portfolio from "../data/portfolio.json";
import { useRoute } from "vue-router";

const route = useRoute();

const detail = portfolio.projects.find(
	(element) => element.slug == route.params.slug
);
</script>