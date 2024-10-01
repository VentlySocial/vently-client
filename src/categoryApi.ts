import { ApiClient, Service } from './apiClient';
import { Category } from './models/Category';

export class CategoryApi {
    private apiClient: ApiClient;

    constructor() {
        this.apiClient = new ApiClient(Service.EVENTS);
    }

    public async getCategories(): Promise<Category[]> {
        return await this.apiClient.get<Category[]>('/categories');
    }
}