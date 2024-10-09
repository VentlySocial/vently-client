import { Point } from "./point";
import { Social } from "./social";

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