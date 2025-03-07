<script lang="ts">
	export let size: 'sm' | 'md' | 'lg' = 'md';

	const sizeMap = {
		sm: 'sm:w-8 sm:h-8 w-6 h-6',
		md: 'sm:w-10 sm:h-10 w-8 h-8',
		lg: 'sm:w-12 sm:h-12 w-10 h-10'
	};
</script>

<div
	class="shrink-0 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white mr-4 shadow-md {sizeMap[
		size
	]}"
>
	<slot></slot>
</div>
