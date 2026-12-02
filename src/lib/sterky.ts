/**
 * Structures and the rooms they fit. Used by the Místnosti section, the header dropdown,
 * the structure pages and the booking form.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { ROOM_GROUPS, STERKY_ROOMS, type SterkyRoomId } from '../data/sterky';

/** Real structures: entries with a cover photo and no generated `structure` */
export async function getSterky() {
  return (await getCollection('inspirace'))
    .filter((e) => e.data.cover && !e.data.structure)
    .sort((a, b) => a.data.order - b.data.order);
}

/** Rooms of one structure: its `fits`, or the single `room` of an example entry */
export const roomsOf = (e: CollectionEntry<'inspirace'>): SterkyRoomId[] =>
  e.data.fits.length ? e.data.fits : e.data.room ? [e.data.room] : [];

/** Stěny / Podlahy with every room (also empty ones) and how many structures fit it */
export async function roomGroups() {
  const items = await getSterky();
  return ROOM_GROUPS.map((g) => ({
    ...g,
    rooms: g.rooms.map((id) => ({ id, label: STERKY_ROOMS[id], count: items.filter((i) => i.data.fits.includes(id)).length })),
  }));
}
