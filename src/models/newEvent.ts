import { Type } from 'class-transformer';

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
        start: Date;
        end?: Date;
        rsvpType: RSVPType;
        categoryId: number;
        cityId: string;
        visibility: EventVisibility;
        language: string;
        latitude: number;
        longitude: number;
        location_label: string;
        photoId?: string;
        photoBlurhash?: string;
        ticketTiers: NewTicketTier[];
}

export interface NewTicketTier {

    name: string;
    description: string;
    price: number;
    currencyId: number;
    quantity: number;
    expiresAt: Date;
}
export default NewEvent