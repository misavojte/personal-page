import { workshopsArray, type Workshop } from '../data/workshops';
import { eventsArray, type EventDetail } from '../data/events';

export function getAllWorkshops(): Workshop[] {
	return workshopsArray;
}

export function findWorkshopBySlug(slug: string): Workshop | null {
	return workshopsArray.find((w) => w.slug === slug) ?? null;
}

export function findParentEvent(workshop: Workshop): EventDetail | null {
	if (!workshop.heldAt) return null;
	return eventsArray.find((e) => e.slug === workshop.heldAt) ?? null;
}

export function getWorkshopsForEventSlug(eventSlug: string): Workshop[] {
	return workshopsArray.filter((w) => w.heldAt === eventSlug);
}
