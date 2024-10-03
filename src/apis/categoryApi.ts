import { ApiClient, Service } from '../utils/apiClient';
import { Category } from '../models/category';

export class CategoryApi {
    private apiClient: ApiClient;

    constructor() {
        this.apiClient = new ApiClient(Service.EVENTS);
    }

    public async getCategories(abortController?: AbortController): Promise<Category[] | null> {
        return await this.apiClient.get<Category[]>('/categories', abortController);
    }
}