import { ApiClient, Service } from '../utils/apiClient';
import { Category } from '../models/category';
import BaseApi from './baseApi';

export class CategoryApi extends BaseApi {
    constructor() {
        super(Service.EVENTS);
    }

    public async setup(): Promise<void> {
        // No setup needed
    }

    public async getCategories(abortController?: AbortController): Promise<Category[] | null> {
        return await this.apiClient.get<Category[]>('/categories', abortController);
    }
}

export default new CategoryApi();
