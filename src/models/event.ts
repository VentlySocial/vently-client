import { Point } from "./point.js";
import { SimpleCohost } from "./simpleCohost.js";
import { Photo } from "./photo.js";
import { SimpleTicketTier } from "./simpleTicketTier.js";
import { RSVPType } from "./rsvpType.js";

export interface Event {
    id: string;
    shortUrl: string;
    userId: string;
    organizationId: string;
    cityId: string;
    name: string;
    location: Point;
    locationLabel: string;
    description: string;
    photoId: string;
    photoBlurhash: string;
    eventInvitationTypeId: number;
    start: Date;
    end: Date;
    visibility: number;
    isHost: boolean;
    language: string;
    categoryId: number;
    categoryName: string;
    categoryEmoji: string;
    lowestPrice: string;
    rsvp: number;
    hasUserRsvpd: boolean;
    hosts: SimpleCohost[];
    rsvpPhotos: Photo[];
    ticketTiers: SimpleTicketTier[];
    rsvpType: RSVPType;
}