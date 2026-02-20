<script lang="ts">
	import { onMount } from 'svelte';
	import HeroSection from '$lib/landing/HeroSection.svelte';
	import LogoBlock from '$lib/landing/LogoBlock.svelte';
	import AnalysisCapabilities from '$lib/landing/AnalysisCapabilities.svelte';
	import FeaturesSection from '$lib/landing/FeaturesSection.svelte';
	import SectionTracker from '$lib/landing/SectionTracker.svelte';
	import ContactForm from '$lib/layouts/ContactForm.svelte';

	let activeSection = 'hero';
	let hamburgerMenuIsOpen = false;

	onMount(() => {
		const options = {
			root: null,
			rootMargin: '-50% 0px',
			threshold: 0
		};

		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					activeSection = entry.target.id;
				}
			});
		}, options);

		const sections = ['hero', 'data-sources', 'use-cases', 'analysis','contactform'];
		sections.forEach((sectionId) => {
			const element = document.getElementById(sectionId);
			if (element) observer.observe(element);
		});

		return () => observer.disconnect();
	});

	function scrollToSection(sectionId: string) {
		const element = document.getElementById(sectionId);
		if (element) {
			element.scrollIntoView({ behavior: 'smooth' });
		}
		if (hamburgerMenuIsOpen) {
			hamburgerMenuIsOpen = false;
		}
	}
</script>

<SectionTracker 
{activeSection}
{hamburgerMenuIsOpen}
onSectionClick={scrollToSection}
/>
<div class="relative mx-auto px-8 md:px-16 lg:px-24 bg-slate-50">

<div class="pt-16"> <!-- Add padding to account for fixed header -->
	<section id="hero" class="h-fit w-full px-8 md:px-16 py-8 ring-1 ring-slate-200">
		<HeroSection />
	</section>

	<section id="logos" class="bg-white min-w-full w-full">
		<div class="mx-auto">
			<LogoBlock />
		</div>
	</section>

	<section id="use-cases">
	<FeaturesSection />

	<section id="analysis">
		<AnalysisCapabilities />
	</section>

	<section id="contactform">
	<ContactForm />
	</section>
	</div>
</div>

<!-- <div class="flex flex-col items-center justify-center min-h-screen p-4 space-y-4">
	<h1 class="text-3xl font-bold">Welcome to PIQ3</h1>
	
	<div class="flex space-x-4">
		<a href="/rpdprvdash/overview" class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">
			RPD PRV Dashboard
		</a>
		<a href="/rpdd-table" class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors">
			RPDD 2018 Table (Non-PRV Awarded)
		</a>
	</div>
</div> -->