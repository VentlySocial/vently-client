import { Point } from "./point.js";

export interface SimpleEvent {
  id: string;
  name: string;
  shortUrl: string;
  photoId: string;
  photoBlurhash: string;
  categoryName: string;
  categoryEmoji: string;
  start: Date;
  rsvps: number;
  location: Point;
}
