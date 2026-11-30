<template>
	<div class="col-12 col-md-4">
		<a
			class="button my-2 p-2 text-center"
			:href="contact.link"
			target="_blank"
		>
			{{ contact.title }}
		</a>
	</div>
</template>

<style lang="scss" scoped>
</style>

<script setup>
defineProps({
	contact: Object,
});
</script>