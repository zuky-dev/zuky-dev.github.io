<template>
	<div class="row my-4">
		<div class="col-12 mb-2 d-flex flex-row gap-3 align-items-center">
			<img
				v-bind:src="'/assets/img/' + work.icon"
				height="60"
				width="60"
				:alt="work.title"
			/>
			<h2 class="d-inline">
				<strong>{{ work.title }}</strong>
				<i> - {{ work.position }}</i>
			</h2>
		</div>
		<div class="col-12">
			<ul class="list-group list-group-flush">
				<li
					v-for="(highlight, index) in work.highlights"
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
	font-size: 1.2rem;
}
</style>

<script setup>
defineProps({
	work: Object,
});
</script>