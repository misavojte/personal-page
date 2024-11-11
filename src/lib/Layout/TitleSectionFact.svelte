<script lang="ts">
    export let margin: boolean = true;
</script>

<h3 class="text-md font-semibold text-primary sm:text-lg {margin ? 'mb-2' : ''}">
    <slot />
</h3>