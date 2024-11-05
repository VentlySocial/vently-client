import { Point } from './point.js';
import { NewTicketTier } from './newTicketTier.js';

export interface NewEvent {
  name: string;
  organizationId?: string;
  description: string;
  start: Date;
  end?: Date;
  rsvpType: 0 | 1;
  categoryId: number;
  cityId: string;
  visibility: 0 | 1;
  language: string;
  location: Point;
  location_label: string;
  photoId?: string;
  photoBlurhash?: string;
  ticketTiers: NewTicketTier[];
}


export default NewEvent