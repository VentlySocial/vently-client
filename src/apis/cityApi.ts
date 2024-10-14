import { ApiClient, Service } from '../utils/apiClient.js';
import { City } from '../models/city.js';
import { Point } from '../models/point.js';
import BaseApi from './baseApi.js';

export class CityApi extends BaseApi {
    constructor() {
        super(Service.EVENTS);
    }

    public setup() {
        // No setup needed
    }

    public async getCityById(uuid: string, abortController?: AbortController): Promise<City | null> {
        return await this.apiClient.get<City>(`/cities/${uuid}`, abortController);
    }

    public async getAllCities(limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<City[] | null> {
        return await this.apiClient.get<City[]>(`/cities?limit=${limit}&offset=${offset}`, abortController);
    }

    public async getCityByLocation(location: Point, abortController?: AbortController): Promise<City | null> {
        return await this.apiClient.get<City>(`/cities?latitude=${location.coordinates[0]}&longitude=${location.coordinates[1]}`, abortController);
    }

    public async getDefaultCity(abortController?: AbortController): Promise<City | null> {
        return await this.apiClient.get<City>(`/cities/default`, abortController);
    }
}

export default new CityApi();
