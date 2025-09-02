import { PlaceResult } from '../types/chat';

export const createEventData = (place: PlaceResult, groupId?: string) => ({
  name: `Activity at ${place.name}`,
  description: `Group activity at ${place.name}\nAddress: ${place.address}`,
  startDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  endDate: new Date(Date.now() + 25 * 60 * 60 * 1000).toISOString(),
  locationIds: [],
  groupIds: groupId ? [groupId] : [],
  type: 'public' as const,
  visibility: 'public' as const,
});

export const formatPlaceRating = (
  rating?: number,
  totalRatings?: number
): string => {
  if (!rating) return '';
  return `⭐ ${rating}${totalRatings ? ` (${totalRatings} reviews)` : ''}`;
};

export const formatOpenStatus = (openNow?: boolean): string => {
  if (openNow === undefined) return '';
  return openNow ? '🟢 Open now' : '🔴 Closed';
};
