<script lang="ts">
	import { BODY_REGULAR } from './styles/typography';
</script>

<li
	class="last-of-type:border-b-0 flex-col gap-x-6 gap-y-3 border-b border-neutral-200 dark:border-neutral-800 py-4 flex justify-between items-center font-medium text-neutral-700 dark:text-neutral-300 sm:flex-row"
>
	<div class="flex items-center w-full sm:w-1/3">
		<slot name="left" />
	</div>
	<div class="flex items-center w-full sm:w-2/3 font-normal">
		<div class={BODY_REGULAR}>
			<slot name="right" />
		</div>
	</div>
</li>
