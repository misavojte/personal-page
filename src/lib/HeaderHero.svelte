<script>
	import HeaderHeroContact from './HeaderHeroContact.svelte';
	import HeaderHeroImage from './HeaderHeroImage.svelte';
	import Container from './Layout/Container.svelte';
	import Title from './Layout/Title.svelte';
	import TitleSub from './Layout/TitleSub.svelte';
	import LL from '../i18n/i18n-svelte';
</script>

<div class="pt-11 sm:pt-12 pb-8 mb-10 sm:mb-12">
	<Container>
		<HeaderHeroImage />
		<div class="flex flex-col py-4 sm:py-5 border-b border-primary gap-1">
			<Title>{$LL.hero.title()}</Title>
			<TitleSub>{$LL.hero.subtitle()}</TitleSub>
		</div>
		<HeaderHeroContact />
	</Container>
</div>
