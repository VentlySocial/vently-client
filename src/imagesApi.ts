import axios from 'axios';
import { PresignedUrlResponse } from './models/presignedResponse';
import { ApiClient, Service } from './apiClient';

export class ImagesApi {
  private apiClient: ApiClient;

  constructor() {
    this.apiClient = new ApiClient(Service.IMAGES);
  }

  public async getPresignedUrl(fileExtension: string): Promise<PresignedUrlResponse> {
    return await this.apiClient.get<PresignedUrlResponse>('/images/presigned-url', { params: { ext: fileExtension } });
  }
};