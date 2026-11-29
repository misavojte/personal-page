<script lang="ts">
	export let dates: string;
</script>

<div class="cv-entry">
	<div class="cv-dates">{dates}</div>
	<div class="cv-body">
		<slot />
	</div>
</div>
