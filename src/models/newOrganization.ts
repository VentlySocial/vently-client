import { Point } from "./point";
import { Social } from "./social";

export interface NewOrganization {
    uuid: string;
    name: string;
    bio: string;
    cityId: number;
    profilePhotoId: string;
    profilePhotoBlurhash: string;
    address: string;
    socials: Social[];
    location: Point;
}