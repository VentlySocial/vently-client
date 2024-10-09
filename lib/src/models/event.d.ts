export interface Event {
    id: string;
    shortUrl: string;
    userId: string;
    organizationId: string;
    name: string;
    latitude: number;
    longitude: number;
    locationLabel: string;
    description: string;
    photoId: string;
    photoBlurhash: string;
    start: Date;
    end: Date;
    visibility: string;
    language: string;
    categoryId: string;
    rsvp: number;
    hasUserRsvpd: boolean;
    cityId: string;
}
