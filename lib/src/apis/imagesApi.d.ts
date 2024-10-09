import { PresignedUrlResponse } from '../models/presignedResponse';
export declare enum ImageSizes {
    SMALL = 120,
    MEDIUM = 320,
    LARGE = 640,
    XLARGE = 1280
}
export declare class ImagesApi {
    private apiClient;
    constructor();
    getPresignedUrl(fileExtension: string): Promise<PresignedUrlResponse | null>;
    uploadImage(image: Blob): Promise<string | null>;
    getImageUrl(imageId: string, size: ImageSizes): string;
}
