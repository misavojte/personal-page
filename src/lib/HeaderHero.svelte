<script>
	import HeaderHeroContact from './HeaderHeroContact.svelte';
	import HeaderHeroImage from './HeaderHeroImage.svelte';
	import Container from './Layout/Container.svelte';
	import Title from './Layout/Title.svelte';
	import TitleSub from './Layout/TitleSub.svelte';
	import LL from '../i18n/i18n-svelte';
</script>

<div class="mb-10 sm:mb-12 h-[450px] mt-14">
	<div class="border-b border-primary-dark max-w-screen-lg h-full mx-auto">
		<div class="max-w-sm w-full mx-auto px-6 sm:max-w-3xl h-full">
			<div class="flex flex-row overflow-visible relative h-full items-center">
				<div>
					<div class="flex flex-col py-4 sm:py-5 gap-1 w-3/5 z-10">
						<Title>{$LL.hero.title()}</Title>
						<TitleSub>{$LL.hero.subtitle()}</TitleSub>
						<HeaderHeroContact />
					</div>
				</div>
				<img
					src="mvtransparent.png"
					alt="Michaela Vojtechovska with a cat on her shoulder, transparent background"
					class="absolute right-0 bottom-0 h-[420px] w-auto -z-1 select-none"
				/>
			</div>
		</div>
	</div>
</div>
