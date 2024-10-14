import { Social } from "./social.js";

export interface UpdateUser {
    firstName?: string;
    lastName?: string;
    bio?: string;
    profilePhotoId?: string;
    profilePhotoBlurhash?: string;
    socials: Social[];
}