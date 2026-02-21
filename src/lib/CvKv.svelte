<script lang="ts">
	export let label: string;
</script>

<div class="cv-kv">
	<span class="cv-label font-bold text-gray-800">{label}</span>
	<span class="text-gray-500">
		<slot />
	</span>
</div>
