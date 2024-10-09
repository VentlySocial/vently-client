import { ApiClient, Service } from '../utils/apiClient';
export class CityApi {
    apiClient;
    constructor() {
        this.apiClient = new ApiClient(Service.EVENTS);
    }
    async getCityById(uuid, abortController) {
        return await this.apiClient.get(`/cities/${uuid}`, abortController);
    }
    async getAllCities(limit = 10, offset = 0, abortController) {
        return await this.apiClient.get(`/cities?limit=${limit}&offset=${offset}`, abortController);
    }
    async getCityByLocation(location, abortController) {
        return await this.apiClient.get(`/cities?latitude=${location.coordinates[0]}&longitude=${location.coordinates[1]}`, abortController);
    }
    async getDefaultCity(abortController) {
        return await this.apiClient.get(`/cities/default`, abortController);
    }
}
export default new CityApi();
