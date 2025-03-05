<script lang="ts">
	import Container from './Layout/Container.svelte';
	import SectionSubSection from './Layout/SectionSubSection.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import TitleSectionSub from './Layout/TitleSectionSub.svelte';
	import LL from '../i18n/i18n-svelte';
</script>

<Container>
	<section class="py-8 border-b border-primary-dark">
		<TitleSectionFact margin={false}>{$LL.landing.aboutme.title()}</TitleSectionFact>
		<TitleSectionCatchphrase>{$LL.landing.aboutme.subtitle()}</TitleSectionCatchphrase>
		<p class="text-md dark:text-neutral-300 mt-4 text-neutral-600 lg:columns-2">
			{$LL.landing.aboutme.content()}
		</p>
	</section>
	<section class="py-8 border-b border-primary-dark">
		<TitleSectionFact>{$LL.landing.aboutme.affiliation.title()}</TitleSectionFact>
		<TitleSectionSub>{$LL.landing.aboutme.affiliation[1].title()}</TitleSectionSub>
		<p class="text-md dark:text-neutral-300 text-neutral-600 mb-2">
			{$LL.landing.aboutme.affiliation[1].content()}
		</p>
		<TitleSectionSub>{$LL.landing.aboutme.affiliation[2].title()}</TitleSectionSub>
		<p class="text-md dark:text-neutral-300 text-neutral-600">
			{$LL.landing.aboutme.affiliation[2].content()}
		</p>
	</section>
	<section class="py-8 mb-10 sm:mb-12">
		<TitleSectionFact>{$LL.landing.aboutme.focus.title()}</TitleSectionFact>
		<SectionSubSection>
			<TitleSectionSub>{$LL.landing.aboutme.focus[1].title()}</TitleSectionSub>
			<p class="text-md dark:text-neutral-300 text-neutral-600">
				{$LL.landing.aboutme.focus[1].content()}
			</p>
		</SectionSubSection>
		<SectionSubSection>
			<TitleSectionSub>{$LL.landing.aboutme.focus[2].title()}</TitleSectionSub>
			<p class="text-md dark:text-neutral-300 text-neutral-600">
				{$LL.landing.aboutme.focus[2].content()}
			</p>
		</SectionSubSection>
		<SectionSubSection>
			<TitleSectionSub>{$LL.landing.aboutme.focus[3].title()}</TitleSectionSub>
			<p class="text-md dark:text-neutral-300 text-neutral-600">
				{$LL.landing.aboutme.focus[3].content()}
			</p>
		</SectionSubSection>
	</section>
</Container>
