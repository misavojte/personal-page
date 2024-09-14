<script lang="ts">
	export let classList = '';
</script>

<!-- Arrow in circle using HTML tags and tailwind CSS -->
<div
	class="{classList
		? classList
		: ''} w-14 h-14 inline-flex relative rounded-full items-center justify-center border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:bg-opacity-50 flex-grow-0 flex-shrink-0"
>
	<!-- div line with height 1px -->
	<div class="bg-gray-300 dark:bg-gray-700 absolute line-main"></div>
	<!-- div line with height 1px -->
	<div class="bg-gray-300 dark:bg-gray-700 absolute line-diagonal-upper"></div>
	<!-- div line with height 1px -->
	<div class="bg-gray-300 dark:bg-gray-700 absolute line-diagonal-lower"></div>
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
