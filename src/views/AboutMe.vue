<template>
	<div
		id="aboutMe"
		class="d-flex flex-column justify-content-center align-items-center"
	>
		<div class="container mt-5">
			<div class="row">
				<h1 class="introduction mx-4">{{ introduction }}</h1>
			</div>
			<div class="row mx-4 mb-5">
				<descriptionPart title="Who am I?">
					<div class="container m-2" v-html="description"></div>
				</descriptionPart>
				<descriptionPart title="How can you contact me?">
					<div class="container">
						<div class="row">
							<contactButton
								v-for="(item, index) in contacts"
								:key="index"
								v-bind:contact="item"
							></contactButton>
						</div>
					</div>
				</descriptionPart>
				<descriptionPart title="What are my skills?">
					<div class="m-2">
						<h2>Primary</h2>
						<div class="container">
							<div class="row">
								<skill
									v-for="(
										item, index
									) in primaryTechnicalSkills"
									:key="index"
									v-bind:skill="item"
								></skill>
							</div>
						</div>
						<hr />
						<h2>Secondary</h2>
						<div class="container">
							<div class="row">
								<skill
									v-for="(
										item, index
									) in secondaryTechnicalSkills"
									:key="index"
									v-bind:skill="item"
								></skill>
							</div>
						</div>
						<hr />
						<h2>Other</h2>
						<div class="container">
							<div class="row">
								<skill
									v-for="(
										item, index
									) in otherTechnicalSkills"
									:key="index"
									v-bind:skill="item"
								></skill>
							</div>
						</div>
					</div>
				</descriptionPart>
				<descriptionPart title="Where have I worked?">
					<div class="container m-2">
						<workEntry
							v-for="(item, index) in workExperiences"
							:key="index"
							v-bind:work="item"
						></workEntry>
					</div>
				</descriptionPart>
				<descriptionPart title="Where have I studied?">
					<div class="container m-2">
						<educationEntry
							v-for="(item, index) in education"
							:key="index"
							v-bind:education="item"
						></educationEntry>
					</div>
				</descriptionPart>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
#aboutMe {
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	min-height: 95vh;

	.introduction {
		font-family: "montserrat";
	}

	h2 {
		font-family: "montserrat";
		font-size: 1.4rem;
		font-weight: 600;
	}
}
</style>

<script setup>
import DescriptionPart from "../components/DescriptionPart.vue";
import ContactButton from "../components/ContactButton.vue";
import Skill from "../components/Skill.vue";
import WorkEntry from "../components/WorkEntry.vue";
import EducationEntry from "../components/EducationEntry.vue";
import aboutMe from "../data/about-me.json";

const introduction = aboutMe.introduction;
const description = aboutMe.description;
const contacts = aboutMe.contacts;

const education = aboutMe.education;
const workExperiences = aboutMe.workExperiences;

const primaryTechnicalSkills = aboutMe.technicalSkills.primary;
const secondaryTechnicalSkills = aboutMe.technicalSkills.secondary;
const otherTechnicalSkills = aboutMe.technicalSkills.other;
</script>