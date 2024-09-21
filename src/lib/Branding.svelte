<script lang="ts">
	import LL from '../i18n/i18n-svelte';
</script>

<a class="flex gap-2 z-50 shrink-0 select-none" href={$LL.LINK('/')}>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		class="w-6 h-6"
		width="100"
		height="100"
		version="1.0"
		viewBox="0 0 75 75"
		><defs
			><clipPath id="a"><path d="M5 7h49v61H5Zm0 0" /></clipPath><clipPath id="b"
				><path d="m21.438 7.508 31.757 55.297-27.648 15.879-31.758-55.297Zm0 0" /></clipPath
			><clipPath id="c"
				><path
					d="M21.438 7.508C6.164 16.278.895 35.762 9.668 51.035c8.77 15.274 28.254 20.543 43.527 11.77Zm0 0"
				/></clipPath
			><clipPath id="d"><path d="M21 7h49v61H21Zm0 0" /></clipPath><clipPath id="e"
				><path d="M21.898 62.871 53.516 7.492l27.691 15.813-31.621 55.379Zm0 0" /></clipPath
			><clipPath id="f"
				><path
					d="M21.898 62.871c15.293 8.734 34.766 3.418 43.5-11.879 8.73-15.293 3.415-34.765-11.882-43.5Zm0 0"
				/></clipPath
			></defs
		><g clip-path="url(#a)"
			><g clip-path="url(#b)"
				><g clip-path="url(#c)"
					><path
						fill="#ff914d"
						d="m21.438 7.508 31.757 55.297-27.648 15.879-31.758-55.297Zm0 0"
					/></g
				></g
			></g
		><g clip-path="url(#d)"
			><g clip-path="url(#e)"
				><g clip-path="url(#f)"
					><path
						fill="#ff914d"
						d="M21.898 62.871 53.516 7.492l27.691 15.813-31.621 55.379Zm0 0"
					/></g
				></g
			></g
		></svg
	>
	<div class="text-gray-700 dark:text-gray-300">
		<div class="text-lg font-bold leading-none inline-flex items-center">
			{$LL.branding.title()}
		</div>
		<div class="text-xs font-normal leading-none text-gray-500 dark:text-gray-400 -mt-0.5">
			{$LL.branding.subtitle()}
		</div>
	</div>
</a>
