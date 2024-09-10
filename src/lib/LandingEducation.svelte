<script>
	import LayoutTimeline from './LayoutTimeline.svelte';
	import LayoutTimelineItem from './LayoutTimelineItem.svelte';
	import Section from './Section.svelte';
	import { Timeline, TimelineItem, Button } from 'flowbite-svelte';
</script>

<Section title="Education">
	<LayoutTimeline>
		<LayoutTimelineItem title="Real-time eye-tracking in map applications" date="2023 - present">
			<p>Applying eye-tracking in web applications for gaze interactions</p>
			<p>
				<span>
					<strong>PhD.</strong> in Geoinformatics and cartography at
					<strong>Palacky University Olomouc</strong>, Czech Republic, EU</span
				>
			</p>
		</LayoutTimelineItem>
		<LayoutTimelineItem
			title="Development of a tool for generating sequence charts from eye-tracking data"
			date="2021 - 2023"
		>
			<p>Programming of a web-based eye-tracking visualisation tool</p>
			<p>
				<span>
					<strong>MSc.</strong> in Geoinformatics and cartography at
					<strong>Palacky University Olomouc</strong>, Czech Republic, EU</span
				>
			</p>
		</LayoutTimelineItem>
		<LayoutTimelineItem title="Erasmus+ exchange program at the University in Oslo" date="2019">
			<p>Data collection and analysis from a glacier and environmental geology study</p>
			<p>
				<span>
					<strong>Study stay</strong> at
					<strong>Universitetet i Oslo</strong>, Norway, EU</span
				>
			</p>
		</LayoutTimelineItem>
		<LayoutTimelineItem
			title="Modelling distribution of European grassland species"
			date="2017 - 2021"
		>
			<p>Large-scale spatial modelling of species distribution in Europe based on climate data</p>
			<p>
				<span>
					<strong>BSc.</strong> in Geoinformatics and cartography at
					<strong>Masaryk University</strong>, Czech Republic, EU</span
				>
			</p>
		</LayoutTimelineItem>
	</LayoutTimeline>
</Section>
