import axios from 'axios';
import { PresignedUrlResponse } from '../models/presignedResponse.js';
import { ApiClient, Service } from '../utils/apiClient.js';
import { VentlyClient } from '../ventlyClient.js'
import BaseApi from './baseApi.js';
import { generateBlurHash } from '../utils/imageBlur.js';
import { ImageUploadResponse } from '../models/imageUploadResponse.js';

export enum ImageSizes {
  SMALL = 120,
  MEDIUM = 240,
  LARGE = 680,
  XLARGE = 1280,
}


export class ImagesApi extends BaseApi {
  constructor() {
    super(Service.IMAGES);
  }

  public setup() {
    // No setup needed
  }
  
  public async getPresignedUrl(fileExtension: string): Promise<PresignedUrlResponse | null> {
    return await this.apiClient.get<PresignedUrlResponse>(`/images/upload?ext=${fileExtension}`);
  }

  public async uploadImage(image: Blob, includeBlurHash: boolean = true): Promise<ImageUploadResponse | null> {
    try {
    const fileExt = image.type.split('/')[1];
    const presignedUrlResponse = await this.getPresignedUrl(fileExt);
    if (presignedUrlResponse) {
      await axios.put(presignedUrlResponse.url, image, {
        headers: {
          'Content-Type': image.type,
        },
      });
      return {
        url: presignedUrlResponse.url,
        uuid: presignedUrlResponse.uuid,
        blurHash: includeBlurHash ? await generateBlurHash(image) : "",
      };
      }
    } catch (error) {
      console.error(error);
    }
    return null;
  }

  public getImageUrl(imageId: string, size: ImageSizes): string {
    return `${VentlyClient.Config.IMAGE_URL_BASE}${size}/${imageId}`;
  }
};

export default new ImagesApi();