import { Social } from "./social";

export interface NewOrganization {
    name: string;
    bio: string;
    cityId: number;
    profilePhotoId: string;
    profilePhotoBlurhash: string;
    socials: Social[];
    address: string;
    latitude: number;
    longitude: number;
}