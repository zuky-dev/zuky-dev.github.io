import { createRouter, createWebHashHistory } from 'vue-router';

import Crossroad from './views/Crossroad.vue';
import AboutMe from './views/AboutMe.vue';
import Portfolio from './views/Portfolio.vue';
import PortfolioDetail from './views/PortfolioDetail.vue';
import NotFound from './views/NotFound.vue';

const TITLE_SUFFIX = '| Lukáš Odler';

const routes = [
	{
		path: '/',
		component: Crossroad,
		meta: {
			title: 'Lukáš Odler',
		},
	},
	{
		path: '/about-me',
		component: AboutMe,
		meta: {
			title: 'About me',
		},
	},
	{
		path: '/portfolio',
		component: Portfolio,
		meta: {
			title: 'Portfolio',
		},
	},
	{
		path: '/portfolio/:slug',
		component: PortfolioDetail,
		meta: {
			title: 'Project',
		},
	},
	{
		path: '/error',
		component: NotFound,
		meta: {
			title: '404',
		},
	},
	{
		path: '/:pathMatch(.*)*',
		redirect: '/error',
	},
];

const router = createRouter({
	// Hash history works on GitHub Pages without any server-side rewrites
	history: createWebHashHistory(),
	routes,
	linkExactActiveClass: 'active',
});

// Replaces vue-page-title
router.afterEach((to) => {
	if (to.meta.title) {
		document.title = `${to.meta.title} ${TITLE_SUFFIX}`;
	}
});

export default router;
