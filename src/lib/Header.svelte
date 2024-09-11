<script lang="ts">
	import Branding from './Branding.svelte';
	import HeaderSwitchDark from './HeaderSwitchDark.svelte';
</script>

<header class="border-b border-gray-200">
	<div class="flex p-6 justify-between items-center gap-4 max-w-screen-lg w-full mx-auto relative">
		<Branding />
		<div>
			<HeaderSwitchDark />
		</div>
	</div>
</header>
