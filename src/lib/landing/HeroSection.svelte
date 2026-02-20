<script lang="ts">
	import { ArrowRightIcon } from 'lucide-svelte';
	import Button from '$lib/components/ui/button/button.svelte';
	import ReportsImage from '$lib/assets/imgs/HeroImage.png'
 
	function scrollToSection(sectionId: string) {
	  const element = document.getElementById(sectionId);
	  if (element) {
		element.scrollIntoView({ behavior: 'smooth' });
	  }
	}
  </script>
  
  
  <section id="hero" class="flex flex-col md:flex-row gap-8 h-fit	bg-slate-50">
	<div class="flex flex-col gap-8 text-balance h-80">	
		<h1 class="animate-fade-in text-4xl md:text-5xl lg:text-6xl text-gray-700 font-light">		
			Turn patient experience data into a competitive edge.
		</h1>
  
		<!-- Subheading -->
		<p class="animate-fade-in text-lg sm:text-lg md:text-xl text-gray-600 max-w-4xl text-balance"><span class="font-semibold">PatientlyIQ</span> transforms unstructured patient experience data into coherent, actionable intelligence, bringing the missing patient and caregiver perspective that augments clinical, operational, and commercial data.</p>
		<!-- CTA Buttons -->
		<div class="flex flex-col sm:flex-row gap-4">
		  <Button 
			on:click={() => scrollToSection('contactform')}
			class="animate-fade-in rounded-full text-sm bg-[#ff5151] text-white hover:bg-orange-200 hover:text-orange-900 hover:ring-1 hover:ring-offset-2 hover:ring-[#ff4a4a] w-full sm:w-auto"
		  >
			<span>Project Inquiries</span>
			<ArrowRightIcon class="ml-1 size-4 transition-transform group-hover:translate-x-1" />
		  </Button>
		  
		  <Button 
			on:click={() => scrollToSection('data-sources')}
			variant="outline" 
			class="animate-fade-in rounded-full text-sm border-[#ff5151] text-[#ff5151] hover:bg-orange-200 w-full sm:w-auto"
		  >
			<span>Learn More</span>
		  </Button>
		</div>

	</div>
	<div class="flex flex-col w-full h-full min-h-96"> <img src={ReportsImage} alt="Reports" class="w-full h-full object-cover" /> </div>
</section>
  
  <style>
	:global(.serif-italic) {
	  font-family: 'IBM Plex Serif', serif;
	  font-weight: 300;
	  font-style: italic;
	  color: #ff5151;
	}
  </style>