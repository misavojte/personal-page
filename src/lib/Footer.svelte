<script>
	import Branding from './Branding.svelte';
	import LL from '../i18n/i18n-svelte';
	import ContainerLarge from './Layout/ContainerLarge.svelte';

	const currentYear = new Date().getFullYear();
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
					<li>
						<a
							href="https://www.muczkova.com"
							target="_blank"
							class="text-neutral-500 dark:text-neutral-300 hover:text-neutral-600 underline dark:hover:text-neutral-200"
						>
							{$LL.footer.links[1]()}
						</a>
					</li>
					<li>
						<a
							href="https://www.geoinformatics.upol.cz/lide/stanislav-popelka/"
							target="_blank"
							class="text-neutral-500 dark:text-neutral-300 hover:text-neutral-600 underline dark:hover:text-neutral-200"
						>
							{$LL.footer.links[2]()}
						</a>
					</li>
				</ul>
			</div>
		</div>
	</ContainerLarge>
</footer>
