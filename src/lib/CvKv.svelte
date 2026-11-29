<script lang="ts">
	export let label: string;
</script>

<div class="cv-kv">
	<span class="cv-label">{label}</span>
	<span class="cv-value">
		<slot />
	</span>
</div>
