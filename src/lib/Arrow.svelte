<script lang="ts">
	export let classList = '';
</script>

<!-- Arrow in circle using HTML tags and tailwind CSS -->
<div
	class="{classList
		? classList
		: ''} w-14 h-14 inline-flex relative rounded-full items-center justify-center border border-neutral-300 dark:border-neutral-700 transition-all duration-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 dark:hover:bg-opacity-50 flex-grow-0 flex-shrink-0"
>
	<!-- div line with height 1px -->
	<div
		class="bg-neutral-300 dark:bg-neutral-700 absolute transition-all duration-300 line-main"
	></div>
	<!-- div line with height 1px -->
	<div
		class="bg-neutral-300 dark:bg-neutral-700 absolute transition-all duration-300 line-diagonal-upper"
	></div>
	<!-- div line with height 1px -->
	<div
		class="bg-neutral-300 dark:bg-neutral-700 absolute transition-all duration-300 line-diagonal-lower"
	></div>
</div>

<style>
	.line-main {
		width: 50%;
		height: 1px;
	}

	.line-diagonal-upper {
		width: 25%;
		height: 1px;
		transform-origin: right bottom;
		transform: translate(50%, -50%) rotate(-45deg);
	}

	.line-diagonal-lower {
		width: 25%;
		height: 1px;
		transform-origin: right top;
		transform: translate(50%, 50%) rotate(45deg);
	}
</style>
