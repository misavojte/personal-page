<script lang="ts">
	export let borderBottom = true;
</script>

<section class="pb-8 mb-8 {borderBottom ? 'border-b border-primary-dark/30' : ''}">
	<slot />
</section>
