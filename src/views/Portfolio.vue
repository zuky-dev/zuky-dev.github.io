<template>
	<div
		id="portfolio"
		class="d-flex flex-column justify-content-center align-items-center"
	>
		<div class="container my-5">
			<div class="row">
				<portfolioEntry
					v-for="(item, index) in projects"
					:key="index"
					v-bind:project="item"
				></portfolioEntry>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
#portfolio {
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	min-height: 100vh;
}
</style>

<script setup>
import PortfolioEntry from "../components/PortfolioEntry.vue";
import portfolio from "../data/portfolio.json";

const projects = portfolio.projects;
</script>