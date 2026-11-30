import { createApp } from 'vue';
import Particles from '@tsparticles/vue3';
import { loadSlim } from '@tsparticles/slim';

import App from './App.vue';
import router from './router';

import '@fortawesome/fontawesome-free/css/all.css';
import 'devicon/devicon.min.css';
import './assets/scss/bootstrap.scss';
import './assets/scss/main.scss';

createApp(App)
	.use(router)
	.use(Particles, {
		init: async (engine) => {
			await loadSlim(engine);
		},
	})
	.mount('#app');
