<script lang="ts">
	/**
	 * Additional classes for the container
	 */
	export let additionalClasses: string = '';
</script>

<div
	class="border border-divider rounded-xl overflow-hidden divide-y divide-divider {additionalClasses}"
>
	<slot />
</div>
