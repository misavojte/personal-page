<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import Card from './Layout/Card.svelte';
	import CardGroup from './Layout/CardGroup.svelte';
	import { socials } from './data/socials';
	import { personal } from './data/personal';
	import { locale } from '../i18n/i18n-svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';

	const { address } = personal;
	$: addressEntries = [
		{
			title: $LL.contact.address.street(),
			content: address.street[$locale]
		},
		{
			title: $LL.contact.address.city(),
			content: address.city[$locale]
		},
		{
			title: $LL.contact.address.zip(),
			content: address.zip
		},
		{
			title: $LL.contact.address.country(),
			content: address.country[$locale]
		}
	];
	const emailEntry = socials.find((item) => item.label === 'Email');
	const otherSocials = socials.filter((item) => item.label !== 'Email');
</script>

<div class="mb-24 mt-24">
	<div class="max-w-sm w-full mx-auto px-5 sm:px-6 md:px-8 sm:max-w-3xl flex-grow">
		<section class="relative">
			<!-- Primary Contact Section -->
			{#if emailEntry}
				<section class="mb-12">
					<div class="flex items-center mb-6">
						<div>
							<TitleSectionFact>{$LL.contact.primaryContact()}</TitleSectionFact>
						</div>
					</div>
					<CardGroup>
						<Card title={emailEntry.label} grouped={true}>
							<a href={emailEntry.href} class="contact-link w-fit">
								{emailEntry.shortHref}
							</a>
						</Card>
					</CardGroup>
				</section>
			{/if}

			<!-- Digital Communication Section -->
			<section class="mb-12">
				<div class="flex items-center mb-6">
					<div>
						<TitleSectionFact>{$LL.contact.digitalCommunication()}</TitleSectionFact>
					</div>
				</div>
				<CardGroup>
					{#each otherSocials as item}
						<Card title={item.label} grouped={true}>
							<a
								href={item.href}
								class="contact-link w-fit"
								target="_blank"
								rel="noopener noreferrer"
							>
								{item.shortHref}
							</a>
						</Card>
					{/each}
				</CardGroup>
			</section>

			<!-- Physical Address Section -->
			<section class="mb-8">
				<div class="flex items-center mb-6">
					<div>
						<TitleSectionFact>{$LL.contact.physicalAddress()}</TitleSectionFact>
					</div>
				</div>
				<CardGroup>
					{#each addressEntries as item}
						{#if item.title === $LL.contact.address.zip() || item.title === $LL.contact.address.city()}
							<Card
								title={item.title}
								description={item.content}
								grouped={true}
								fullWidth={false}
							/>
						{:else}
							<Card title={item.title} description={item.content} grouped={true} />
						{/if}
					{/each}
				</CardGroup>
			</section>
		</section>
	</div>
</div>

<style lang="postcss">
	.contact-link {
		@apply text-sm text-neutral-600 dark:text-neutral-400 font-medium transition-all duration-200 underline decoration-neutral-600/30 underline-offset-4;
	}

	.contact-link:hover {
		@apply text-neutral-900 dark:text-neutral-100 decoration-neutral-900 dark:decoration-neutral-100;
	}
</style>
