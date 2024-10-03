import axios from 'axios';
import { PresignedUrlResponse } from '../models/presignedResponse';
import { ApiClient, Service } from '../utils/apiClient';
import { Configs } from '../utils/configs';

export enum ImageSizes {
  SMALL = 120,
  MEDIUM = 320,
  LARGE = 640,
  XLARGE = 1280,
}
export class ImagesApi {
  private apiClient: ApiClient;

  constructor() {
    this.apiClient = new ApiClient(Service.IMAGES);
  }

  public async getPresignedUrl(fileExtension: string): Promise<PresignedUrlResponse | null> {
    return await this.apiClient.get<PresignedUrlResponse>(`/images/presigned-url?ext=${fileExtension}`);
  }

  public async uploadImage(image: Blob): Promise<string | null> {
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

  public getImageUrl(imageId: string, size: ImageSizes): string {
    return `${Configs.IMAGE_URL_BASE}/${size}/${imageId}.jpg`;
  }
};
