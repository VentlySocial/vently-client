export interface Post {
    uuid: string;
    userId: string;
    postedBy: string;
    postedByPhotoId: string;
    postedByPhotoBlurHash: string;
    postedOn: string;
    text: string;
    photoId?: string;
    photoBlurHash?: string;
    postTypeId: number;
    eventId?: string;
    eventName?: string;
    cityId: string;
    cityName: string;
    hasLikedPost: boolean;
    likeCount: number;
    organizationId?: string;
    commentCount?: number;
    highlight: boolean;
    organizationName?: string;
}