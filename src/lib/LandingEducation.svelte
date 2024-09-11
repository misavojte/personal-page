<script>
	import LayoutTimeline from './LayoutTimeline.svelte';
	import LayoutTimelineItem from './LayoutTimelineItem.svelte';
	import Section from './Section.svelte';
	import LL from '../i18n/i18n-svelte';
</script>

<Section title={$LL.education.title()}>
	<LayoutTimeline>
		<LayoutTimelineItem
			title={$LL.education.phd.title()}
			date={`2023 - ${$LL.education.present()}`}
		>
			<p>{$LL.education.phd.description()}</p>
			<p>
				<span>
					<strong>{$LL.education.phd.degree()}</strong>, {$LL.education.phd.field()}
					<strong>{$LL.education.phd.at()}</strong>, {$LL.education.phd.location()}
				</span>
			</p>
		</LayoutTimelineItem>
		<LayoutTimelineItem title={$LL.education.msc.title()} date="2021 - 2023">
			<p>{$LL.education.msc.description()}</p>
			<p>
				<span>
					<strong>{$LL.education.msc.degree()}</strong>, {$LL.education.msc.field()}
					<strong>{$LL.education.msc.at()}</strong>, {$LL.education.msc.location()}
				</span>
			</p>
		</LayoutTimelineItem>
		<LayoutTimelineItem title={$LL.education.erasmus.title()} date="2019">
			<p>{$LL.education.erasmus.description()}</p>
			<p>
				<span>
					<strong>{$LL.education.erasmus.degree()}</strong>, {$LL.education.erasmus.field()}
					<strong>{$LL.education.erasmus.at()}</strong>, {$LL.education.erasmus.location()}
				</span>
			</p>
		</LayoutTimelineItem>
		<LayoutTimelineItem title={$LL.education.bsc.title()} date="2017 - 2021">
			<p>{$LL.education.bsc.description()}</p>
			<p>
				<span>
					<strong>{$LL.education.bsc.degree()}</strong>, {$LL.education.bsc.field()}
					<strong>{$LL.education.bsc.at()}</strong>, {$LL.education.bsc.location()}
				</span>
			</p>
		</LayoutTimelineItem>
	</LayoutTimeline>
</Section>
