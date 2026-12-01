<template>
	<div class="col-12 px-0 py-1 descriptionPartWrap" :class="active">
		<div class="descriptionPart" :class="active">
			<div
				class="descriptionPartTitle p-3"
				@click="setActive"
				:class="active"
			>
				{{ title }}
			</div>
			<div class="descriptionPartDetail">
				<div class="detail d-flex flex-column p-2">
					<slot></slot>
				</div>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.descriptionPart {
	font-family: "montserrat";

	.descriptionPartTitle {
		background: #eaeaea;
		border: 2px solid #eaeaea;
		width: 100%;
		text-align: center;
		font-weight: bold;
		text-transform: uppercase;
		overflow: hidden;
		position: relative;
		z-index: 100;
		cursor: pointer;

		// lg and up (Bootstrap media-breakpoint-up(lg)); md and smaller stay fully opaque
		@media (min-width: 992px) {
			background: rgba(#eaeaea, 0.7);
			border-color: rgba(#eaeaea, 0.7);
		}

		&.active {
			background: #181818;
			border-color: #181818;
			color: #eaeaea;
		}

		&:not(.active) {
			&::after {
				content: "";
				z-index: -99;
				position: absolute;
				top: 0;
				bottom: 0;
				left: 0;
				right: 0;
				background: #181818;
				transform: translateX(-150%) skew(30deg);
			}

			&:hover {
				border-color: #181818;
				color: #eaeaea;

				&::after {
					transform: translateX(-20%) skew(30deg);
				}
			}
		}
	}

	.descriptionPartDetail {
		max-height: 0;
		overflow: auto;

		.detail {
			border: 2px solid #181818;
			background: #eaeaea;

			@media (min-width: 992px) {
				background: rgba(#eaeaea, 0.7);
			}
		}
	}

	&.active {
		.descriptionPartDetail {
			max-height: 50vh;
		}
	}
}
</style>

<script setup>
import { ref } from "vue";

defineProps({
	title: String,
});

const active = ref("");

function setActive() {
	active.value = active.value === "active" ? "" : "active";
}
</script>