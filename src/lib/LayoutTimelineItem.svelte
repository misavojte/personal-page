<script lang="ts">
	import { HEADING_THREE, BODY_SMALL } from './styles/typography';

	export let title = 'No title provided';
	export let date = 'No time provided';
	export let location = 'No location provided';
	export let description = 'No description provided';
</script>

<li class="ms-4 mb-4 p-4">
	<div
		class="absolute w-3 h-3 bg-neutral-200 rounded-full mt-1.5 -start-1.5 border border-white dark:border-neutral-900 dark:bg-neutral-700"
	></div>
	<section>
		<h3 class={HEADING_THREE + ' mb-2'}>
			{title}
		</h3>
		<ul class="space-y-1">
			<li>
				<span class={BODY_SMALL}>{description}</span>
			</li>
			<li>
				<span class={BODY_SMALL}>{location}</span>
			</li>
			<li>
				<time class={BODY_SMALL}>{date}</time>
			</li>
		</ul>
	</section>
</li>
