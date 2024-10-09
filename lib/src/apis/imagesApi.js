import axios from 'axios';
import { ApiClient, Service } from '../utils/apiClient';
import { Configs } from '../utils/configs';
export var ImageSizes;
(function (ImageSizes) {
    ImageSizes[ImageSizes["SMALL"] = 120] = "SMALL";
    ImageSizes[ImageSizes["MEDIUM"] = 320] = "MEDIUM";
    ImageSizes[ImageSizes["LARGE"] = 640] = "LARGE";
    ImageSizes[ImageSizes["XLARGE"] = 1280] = "XLARGE";
})(ImageSizes || (ImageSizes = {}));
export class ImagesApi {
    apiClient;
    constructor() {
        this.apiClient = new ApiClient(Service.IMAGES);
    }
    async getPresignedUrl(fileExtension) {
        return await this.apiClient.get(`/images/upload?ext=${fileExtension}`);
    }
    async uploadImage(image) {
        const presignedUrlResponse = await this.getPresignedUrl(image.type.split('/')[1]);
        if (presignedUrlResponse) {
            await axios.put(presignedUrlResponse.url, image, {
                headers: {
                    'Content-Type': image.type,
                },
            });
            return presignedUrlResponse.uuid;
        }
        return null;
    }
    getImageUrl(imageId, size) {
        return `${Configs.IMAGE_URL_BASE}/${size}/${imageId}.jpg`;
    }
}
;
