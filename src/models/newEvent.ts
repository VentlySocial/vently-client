import { Type } from 'class-transformer';
import { Point } from './point';
import { TicketTier } from './ticketTier';

export enum EventVisibility {
    PUBLIC = 0,
    INVITE_ONLY = 1
  }
  
  export enum RSVPType {
    OPEN = 0,
    REQUEST_TO_JOIN = 1
  }

export interface NewEvent {
  name: string;
  organizationId?: string;
  description: string;
  start: Date,
  end?: Date,
  rsvpType: RSVPType,
  categoryId: number,
  cityId: string,
  visibility: EventVisibility,
  language: string,
  location: Point,
  location_label: string,
  photoId?: string,
  photoBlurhash?: string,
  ticketTiers: TicketTier[]
}


export default NewEvent