<script lang="ts">
	export let href: string;
	export let content: string;
	export let description: string | undefined = undefined;
</script>

<a
	{href}
	class="group block bg-gradient-to-br from-white/70 to-white/90 dark:from-background-90/50 dark:to-background/70 p-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 ease-out backdrop-blur-sm hover:translate-y-[-4px] transform"
>
	<div class="flex items-start w-full justify-between">
		<div class="flex gap-x-4 items-start">
			<div
				class="w-8 h-8 inline-flex items-center justify-center text-primary-dark group-hover:text-primary transition-all group-hover:scale-110 duration-200"
			>
				<slot />
			</div>
			<div>
				<span class="dark:text-neutral-100 text-neutral-800 text-md sm:text-lg leading-none block">
					{content}
				</span>
				{#if description}
					<p class="text-sm text-neutral-600 dark:text-neutral-400 mt-1.5 leading-snug">
						{description}
					</p>
				{/if}
			</div>
		</div>

		<!-- Chevron with hover effect -->
		<div
			class="text-primary opacity-60 group-hover:opacity-100 transform group-hover:translate-x-1.5 transition-all duration-200 ml-3 mt-1"
		>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="16"
				height="16"
				fill="currentColor"
				viewBox="0 0 16 16"
				class="group-hover:scale-110"
			>
				<path
					fill-rule="evenodd"
					d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"
				/>
			</svg>
		</div>
	</div>
</a>
