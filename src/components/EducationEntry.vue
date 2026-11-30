<template>
	<div class="row my-4">
		<div class="col-12 mb-2 d-flex flex-row gap-3 align-items-center">
			<img
				v-bind:src="'/assets/img/' + education.icon"
				height="60"
				width="60"
				:alt="education.title"
			/>
			<h2 class="d-inline">
				<strong>{{ education.title }}</strong>
				<i> - {{ education.degree }}</i>
			</h2>
		</div>
		<div class="col-12">
			<ul class="list-group list-group-flush">
				<li
					v-for="(highlight, index) in education.highlights"
					:key="index"
					class="list-group-item"
					v-html="highlight"
				></li>
			</ul>
		</div>
	</div>
</template>

<style lang="scss" scoped>
h2 {
	font-size: 1.4rem;
}
</style>

<script setup>
defineProps({
	education: Object,
});
</script>