import { Point } from "./point.js";
import { Social } from "./social.js";

export interface Organization {
    uuid: string,
    name: string,
    bio: string,
    profilePhotoId: string,
    profilePhotoBlurhash: string,
    cityId: string,
    followerCount: number,
    isOwner: boolean,
    isFollowing: boolean,
    address: string,
    location: Point,
    socials: Social[]
}