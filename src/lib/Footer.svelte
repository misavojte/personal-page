<script>
	import LL from '../i18n/i18n-svelte';
	import ContainerLarge from './Layout/ContainerLarge.svelte';

	const currentYear = new Date().getFullYear();

	const links = [
		{
			href: 'https://www.muczkova.com',
			label: $LL.footer.links['1']()
		},
		{
			href: 'https://www.geoinformatics.upol.cz/lide/stanislav-popelka/',
			label: $LL.footer.links['2']()
		}
	];
</script>

<footer
	class="flex justify-center items-center p-6 gap-6 mt-20 flex-col border-t border-neutral-200 dark:border-neutral-800"
>
	<ContainerLarge>
		<div class="flex items-center justify-between gap-4 flex-col flex-wrap">
			<p class="text-neutral-500 text-sm dark:text-neutral-300 mb-4">
				{$LL.footer.text(currentYear)}
			</p>
			<div class="text-sm dark:text-neutral-300 text-neutral-500">
				<p>
					{$LL.footer.colleagues()}
				</p>
				<ul class="list-disc list-inside mt-2">
					{#each links as link}
						<li>
							<a
								href={link.href}
								target="_blank"
								class="text-neutral-500 dark:text-neutral-300 hover:text-neutral-600 underline dark:hover:text-neutral-200"
							>
								{link.label}
							</a>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</ContainerLarge>
</footer>
