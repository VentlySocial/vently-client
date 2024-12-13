import { Point } from "./point.js";
import { SimpleCohost } from "./simpleCohost.js";
import { SimpleTicketTier } from "./simpleTicketTier.js";
import { SimpleUser } from "./simpleUser.js";

export interface SimpleEvent {
  id: string;
  name: string;
  shortUrl: string;
  photoId: string;
  photoBlurhash: string;
  hostPhotoId: string;
  hostPhotoBlurhash: string;
  categoryName: string;
  categoryEmoji: string;
  start: Date;
  rsvps: number;
  ticketTiers: SimpleTicketTier[];
  cohosts: SimpleCohost[];
  attendees: SimpleUser[];
  location: Point;
  location_label: string;
}
