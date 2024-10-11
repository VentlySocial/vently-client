import { Type } from 'class-transformer';
import { Point } from './point';
import { TicketTier } from './ticketTier';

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
  ticketTiers: TicketTier[];
}


export default NewEvent