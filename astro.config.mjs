// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: process.env.SITE_URL || 'https://landmate-rgb.github.io',
	base: process.env.BASE_PATH || '/',
	trailingSlash: 'always',
	integrations: [
		starlight({
			title: 'Cyberpunk Critical Red',
			favicon: '/favicon.ico',
			description: 'Compendio de reglas del mod Cyberpunk Critical Red.',
			customCss: ['./src/styles/custom.css'],
			components: {
				Head: './src/components/Head.astro',
				Header: './src/components/Header.astro',
				ThemeSelect: './src/components/ThemeSelect.astro',
			},
			defaultLocale: 'root',
			locales: {
				root: {
					label: 'Español',
					lang: 'es',
				},
			},
			sidebar: [
				{
					label: 'Inicio',
					collapsed: true,
					items: [{ autogenerate: { directory: 'inicio' } }],
				},
				{
					label: 'Reglas',
					collapsed: true,
					items: [{ autogenerate: { directory: 'reglas' } }],
				},
				{
					label: 'Personajes',
					collapsed: true,
					items: [{ autogenerate: { directory: 'personajes' } }],
				},
				{
					label: 'Equipo',
					collapsed: true,
					items: [{ autogenerate: { directory: 'equipo' } }],
				},
				{
					label: 'Roles',
					collapsed: true,
					items: [{ autogenerate: { directory: 'roles' } }],
				},
				{
					label: 'Biotecnologia',
					collapsed: true,
					items: [{ autogenerate: { directory: 'biotecnologia' } }],
				},
				{
					label: 'Cibernetica',
					collapsed: true,
					items: [{ autogenerate: { directory: 'cibernetica' } }],
				},
				{
					label: 'Netrunning',
					collapsed: true,
					items: [{ autogenerate: { directory: 'netrunning' } }],
				},
			],
		}),
	],
});
