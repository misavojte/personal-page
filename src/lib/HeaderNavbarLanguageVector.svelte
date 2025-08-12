<script lang="ts">
	export let locale: 'cs' | 'en' = 'en';
	// Slightly larger by default
	export let size: string = '5';
</script>

<svg
	aria-hidden="true"
	class="h-{size} w-{size} rounded-full me-2 shrink-0"
	xmlns="http://www.w3.org/2000/svg"
	viewBox="0 0 512 512"
>
	{#if locale === 'en'}
		<!-- EU flag (simplified): blue field with 12 gold circles forming a ring -->
		<rect width="512" height="512" fill="#0b3d91" />
		<g fill="#ffd700">
			<circle cx="376" cy="256" r="10" />
			<circle cx="360" cy="316" r="10" />
			<circle cx="316" cy="360" r="10" />
			<circle cx="256" cy="376" r="10" />
			<circle cx="196" cy="360" r="10" />
			<circle cx="152" cy="316" r="10" />
			<circle cx="136" cy="256" r="10" />
			<circle cx="152" cy="196" r="10" />
			<circle cx="196" cy="152" r="10" />
			<circle cx="256" cy="136" r="10" />
			<circle cx="316" cy="152" r="10" />
			<circle cx="360" cy="196" r="10" />
		</g>
	{:else}
		<!-- Czech Republic flag -->
		<g fill-rule="evenodd">
			<path fill="#d7141a" d="M0 256h512v256H0z" />
			<path fill="#fff" d="M0 0h512v256H0z" />
			<path fill="#11457e" d="M0 0l256 256L0 512z" />
		</g>
	{/if}
</svg>
