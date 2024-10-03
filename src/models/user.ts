import { Social } from "./social";

export interface User {
    uuid: string;
    name: string;
    photo: string;
    photoBlurHash: string;
    socials: Social[];
    bio: string;
    follower_count: number;
    following_count: number;
}