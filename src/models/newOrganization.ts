import { Point } from "./point.js";
import { Social } from "./social.js";

export interface NewOrganization {
    name: string;
    bio?: string;
    cityId: string;
    profilePhotoId?: string;
    profilePhotoBlurhash?: string;
    address: string;
    socials?: Social[];
    location: Point;
}