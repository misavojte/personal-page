<script>
	import HeaderHeroContact from './HeaderHeroContact.svelte';
	import HeaderHeroImage from './HeaderHeroImage.svelte';
	import Container from './Layout/Container.svelte';
	import Title from './Layout/Title.svelte';
	import TitleSub from './Layout/TitleSub.svelte';
	import LL from '../i18n/i18n-svelte';
</script>

<Container>
	<div class="pb-20 sm:pb-24">
		<HeaderHeroImage />
		<div class="flex flex-col py-4 sm:py-5 border-b border-primary gap-1">
			<Title>{$LL.hero.title()}</Title>
			<TitleSub>{$LL.hero.subtitle()}</TitleSub>
		</div>
		<HeaderHeroContact />
	</div>
</Container>
