<script>
	import LayoutTimeline from './LayoutTimeline.svelte';
	import LayoutTimelineItem from './LayoutTimelineItem.svelte';
	import Section from './Section.svelte';
	import LL from '../i18n/i18n-svelte';
</script>

<Section title={$LL.education.title()}>
	<LayoutTimeline>
		<LayoutTimelineItem
			title={$LL.education.phd.degree() + ' ' + $LL.education.phd.field()}
			date={`2023 - ${$LL.education.present()}`}
			location={$LL.education.phd.at() + ', ' + $LL.education.phd.location()}
			description={$LL.education.phd.description()}
		/>
		<LayoutTimelineItem
			title={$LL.education.msc.degree() + ' ' + $LL.education.msc.field()}
			date="2021 - 2023"
			description={$LL.education.msc.description()}
			location={$LL.education.msc.at() + ', ' + $LL.education.msc.location()}
		/>
		<LayoutTimelineItem
			title={$LL.education.erasmus.degree() + ' ' + $LL.education.erasmus.field()}
			date="2019"
			description={$LL.education.erasmus.description()}
			location={$LL.education.erasmus.at() + ', ' + $LL.education.erasmus.location()}
		/>
		<LayoutTimelineItem
			title={$LL.education.bsc.degree() + ' ' + $LL.education.bsc.field()}
			date="2017 - 2021"
			description={$LL.education.bsc.description()}
			location={$LL.education.bsc.at() + ', ' + $LL.education.bsc.location()}
		/>
	</LayoutTimeline>
</Section>
