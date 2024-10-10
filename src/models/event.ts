import { EventVisibility } from "./newEvent";

import { Point } from "./point";

export interface Event {
    id: string;
    shortUrl: string;
    userId: string;
    organizationId: string;
    name: string;
    location: Point;
    locationLabel: string;
    description: string;
    photoId: string;
    photoBlurhash: string;
    eventInvitationTypeId: number;
    start: Date;
    end: Date;
    visibility: EventVisibility;
    language: string;
    categoryId: number;
    rsvp: number;
    hasUserRsvpd: boolean;
}