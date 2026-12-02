import CommitteeUpdate from './updates/2026-11-25.astro';
import WeedingUpdate from './updates/2026-11-26.astro';

export const updates = [
  { date: '2026-11-25', subject: 'Environmental Committee Update', Body: CommitteeUpdate },
  { date: '2026-11-26', subject: 'Environmental Committee Weeding Update', Body: WeedingUpdate },
].sort((left, right) => right.date.localeCompare(left.date));

const formatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });

export function dateLabel(date: string) {
  return formatter.format(new Date(date));
}
