import { error } from '@sveltejs/kit';
import { eventsArray } from '$lib/data/events';

/** @type {import('./$types').PageLoad} */
export function load({ params }) {
	/*if (params.slug === 'hello-world') {
		return {
			title: 'Hello world!',
			content: 'Welcome to our blog. Lorem ipsum dolor sit amet...'
		};
	}*/
	const event = eventsArray.find((event) => event.slug === params.slug);

	if (!event) {
		error(404, 'Event not found');
	}

	return {
		event
	};
}
