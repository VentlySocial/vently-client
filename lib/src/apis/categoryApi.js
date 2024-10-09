import { ApiClient, Service } from '../utils/apiClient';
export class CategoryApi {
    apiClient;
    constructor() {
        this.apiClient = new ApiClient(Service.EVENTS);
    }
    async getCategories(abortController) {
        return await this.apiClient.get('/categories', abortController);
    }
}
