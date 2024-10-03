import { ApiClient, Service } from '../utils/apiClient';
import { City } from '../models/city';

export class CityApi {
    private apiClient: ApiClient;

    constructor() {
        this.apiClient = new ApiClient(Service.EVENTS);
    }

    public async getCityById(id: number, abortController?: AbortController): Promise<City | null> {
        return await this.apiClient.get<City>(`/cities/${id}`, abortController);
    }

    public async getAllCities(limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<City[] | null> {
        return await this.apiClient.get<City[]>(`/cities?limit=${limit}&offset=${offset}`, abortController);
    }
}

export default new CityApi();
