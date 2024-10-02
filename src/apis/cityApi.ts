import { ApiClient, Service } from '../utils/apiClient';
import { City } from '../models/city';

export class CityApi {
    private apiClient: ApiClient;

    constructor() {
        this.apiClient = new ApiClient(Service.EVENTS);
    }

    public async getCityById(id: number): Promise<City> {
        return await this.apiClient.get<City>(`/cities/${id}`);
    }

    public async getAllCities(limit: number = 10, offset: number = 0): Promise<City[]> {
        return await this.apiClient.get<City[]>(`/cities?limit=${limit}&offset=${offset}`);
    }
}

export default new CityApi();
