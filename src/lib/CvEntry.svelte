<script lang="ts">
	export let dates: string;
</script>

<div class="cv-entry">
	<div class="cv-dates text-gray-500">{dates}</div>
	<div>
		<slot />
	</div>
</div>
