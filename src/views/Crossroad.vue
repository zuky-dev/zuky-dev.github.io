<template>
	<div
		id="main"
		class="d-flex flex-column justify-content-center align-items-center"
	>
		<h1 class="text-center">Lukas Odler</h1>
		<div class="row justify-content-center">
			<router-link
				to="/about-me"
				class="button col-12 my-2 p-2 text-center"
			>
				About me
			</router-link>
			<router-link
				to="/portfolio"
				class="button col-12 my-2 p-2 text-center"
			>
				Portfolio
			</router-link>
		</div>
	</div>
</template>

<style lang="scss" scoped>
#main {
	position: fixed;
	top: 0;
	bottom: 0;
	left: 0;
	right: 0;

	h1 {
		font-family: "tartarus";
		font-size: 5rem;
	}
}
</style>
