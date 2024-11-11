<script lang="ts">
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
		<h3 class="text-lg font-semibold">
			{title}
		</h3>
		<ul>
			<li>
				<span class="font-normal leading-none text-neutral-500 dark:text-neutral-500"
					>{description}</span
				>
			</li>
			<li>
				<span class="font-normal leading-none text-neutral-500 dark:text-neutral-500"
					>{location}</span
				>
			</li>
			<li>
				<time class="mb-1 font-normal leading-none text-neutral-500 dark:text-neutral-500"
					>{date}</time
				>
			</li>
		</ul>
	</section>
</li>
