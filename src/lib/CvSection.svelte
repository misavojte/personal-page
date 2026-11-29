<script lang="ts">
	export let title: string;
</script>

<section class="cv-section">
	<h2 class="cv-heading">{title}</h2>
	<hr class="cv-rule" />
	<slot />
</section>
