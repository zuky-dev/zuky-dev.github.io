<template>
	<div class="col-6 col-md-3 my-1 p-1 text-center">
		<i v-bind:class="'devicon-' + skill.devicon + '-plain'" class="m-1"></i>
		<span>{{ skill.title }}</span>
	</div>
</template>

<style lang="scss" scoped>
</style>

<script setup>
defineProps({
	skill: Object,
});
</script>