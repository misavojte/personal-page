<script lang="ts">
	import Container from './Layout/Container.svelte';
	import SectionSubSection from './Layout/SectionSubSection.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import UnderlyingCard from './Layout/UnderlyingCard.svelte';
	import LL from '../i18n/i18n-svelte';
	import Icon from './Layout/Icon.svelte';
	import { BODY_REGULAR, HEADING_THREE, BODY_SMALL } from './styles/typography';
</script>

<Container>
	<!-- About Me Section with refined header design -->
	<section class="mb-32 relative">
		<!-- Refined section header -->
		<div class="mb-8 border-l-4 border-primary pl-4">
			<TitleSectionFact margin={false}>{$LL.landing.aboutme.title()}</TitleSectionFact>
			<TitleSectionCatchphrase>{$LL.landing.aboutme.subtitle()}</TitleSectionCatchphrase>
		</div>
		<p class={BODY_REGULAR + ' lg:columns-2 gap-8 mt-4'}>
			{$LL.landing.aboutme.content()}
		</p>
	</section>

	<!-- Affiliation Section with refined header -->
	<section class="mb-24 relative">
		<div class="mb-8 border-l-4 border-primary pl-4">
			<TitleSectionFact margin={false}>{$LL.landing.aboutme.affiliation.title()}</TitleSectionFact>
			<p class={BODY_SMALL + ' mt-1'}>
				{$LL.landing.aboutme.affiliation.description()}
			</p>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
			<UnderlyingCard variant="light">
				<h3 class={HEADING_THREE}>
					{$LL.landing.aboutme.affiliation[1].title()}
				</h3>
				<p class={BODY_SMALL + ' mt-3'}>
					{$LL.landing.aboutme.affiliation[1].content()}
				</p>
			</UnderlyingCard>

			<UnderlyingCard variant="light">
				<h3 class={HEADING_THREE}>
					{$LL.landing.aboutme.affiliation[2].title()}
				</h3>
				<p class={BODY_SMALL + ' mt-3'}>
					{$LL.landing.aboutme.affiliation[2].content()}
				</p>
			</UnderlyingCard>
		</div>
	</section>

	<!-- Research Focus Section with refined header -->
	<section class="mb-24 relative">
		<div class="mb-8 border-l-4 border-primary pl-4">
			<TitleSectionFact margin={false}>{$LL.landing.aboutme.focus.title()}</TitleSectionFact>
			<p class={BODY_SMALL + ' mt-1'}>
				{$LL.landing.aboutme.focus.description()}
			</p>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
			<UnderlyingCard variant="light">
				<div
					class="w-10 h-10 rounded-full bg-primary-dark/10 flex items-center justify-center mb-3"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="20"
						height="20"
						fill="currentColor"
						class="text-primary-dark"
						viewBox="0 0 16 16"
					>
						<path
							d="M14 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h12zM2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2z"
						/>
						<path
							d="M6.854 4.646a.5.5 0 0 1 0 .708L4.207 8l2.647 2.646a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 0 1 .708 0zm2.292 0a.5.5 0 0 0 0 .708L11.793 8l-2.647 2.646a.5.5 0 0 0 .708.708l3-3a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708 0z"
						/>
					</svg>
				</div>
				<h3 class={HEADING_THREE}>
					{$LL.landing.aboutme.focus[1].title()}
				</h3>
				<p class={BODY_SMALL + ' mt-2'}>
					{$LL.landing.aboutme.focus[1].content()}
				</p>
			</UnderlyingCard>

			<UnderlyingCard variant="light">
				<div
					class="w-10 h-10 rounded-full bg-primary-dark/10 flex items-center justify-center mb-3"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="20"
						height="20"
						fill="currentColor"
						class="text-primary-dark"
						viewBox="0 0 16 16"
					>
						<path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
						<path
							d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z"
						/>
					</svg>
				</div>
				<h3 class={HEADING_THREE}>
					{$LL.landing.aboutme.focus[2].title()}
				</h3>
				<p class={BODY_SMALL + ' mt-2'}>
					{$LL.landing.aboutme.focus[2].content()}
				</p>
			</UnderlyingCard>

			<UnderlyingCard variant="light">
				<div
					class="w-10 h-10 rounded-full bg-primary-dark/10 flex items-center justify-center mb-3"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="20"
						height="20"
						fill="currentColor"
						class="text-primary-dark"
						viewBox="0 0 16 16"
					>
						<path
							d="M1 2.828c.885-.37 2.154-.769 3.388-.893 1.33-.134 2.458.063 3.112.752v9.746c-.935-.53-2.12-.603-3.213-.493-1.18.12-2.37.461-3.287.811V2.828zm7.5-.141c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492V2.687zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.877a.5.5 0 0 0 .78 0c.633-.79 1.814-1.019 3.222-.877 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.809 8.985.936 8 1.783z"
						/>
					</svg>
				</div>
				<h3 class={HEADING_THREE}>
					{$LL.landing.aboutme.focus[3].title()}
				</h3>
				<p class={BODY_SMALL + ' mt-2'}>
					{$LL.landing.aboutme.focus[3].content()}
				</p>
			</UnderlyingCard>
		</div>
	</section>
</Container>
