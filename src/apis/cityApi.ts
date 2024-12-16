import { ApiClient, Service } from '../utils/apiClient.js';
import { City } from '../models/city.js';
import { Point } from '../models/point.js';
import BaseApi from './baseApi.js';
import { VentlyObservable } from '../utils/ventlyObservable.js';
import { LocalCache } from '../utils/localCache.js';

export class CityApi extends BaseApi {
    constructor() {
        super(Service.EVENTS);
    }

    public readonly currentCity = new VentlyObservable<City | null>(null);

    public setup() {
        this.currentCity.value = null;
        LocalCache.removeItem(`current-city`);
        const cachedCity = LocalCache.getItem<City>(`current-city`);
        if (cachedCity) {
            this.currentCity.value = cachedCity;
        }
    }

    public setCurrentCity(city: City) {
        this.currentCity.value = city;
        LocalCache.cacheItem(`current-city`, city);
    }

    public getCurrentCity(): City | null {
        return this.currentCity.value;
    }

    public async getCityById(uuid: string, abortController?: AbortController): Promise<City | null> {
        return await this.apiClient.get<City>(`/cities/${uuid}`, abortController);
    }

    public async getAllCities(limit: number = 10, offset: number = 0, keyword?: string, abortController?: AbortController): Promise<City[] | null> {
        return await this.apiClient.get<City[]>(`/cities?limit=${limit}&offset=${offset}&keyword=${keyword}`, abortController);
    }

    public async getCityByLocation(location: Point, setCurrentCity: boolean = true, abortController?: AbortController): Promise<City | null> {
        const city = await this.apiClient.get<City>(`/cities?latitude=${location.coordinates[1]}&longitude=${location.coordinates[0]}`, abortController);
        if (setCurrentCity) {
            this.currentCity.value = city;
            LocalCache.cacheItem(`current-city`, city);
        }
        return city;
    }

    public async getDefaultCity(setCurrentCity: boolean = true, abortController?: AbortController): Promise<City | null> {
        const city = await this.apiClient.get<City>(`/cities/default`, abortController);
        if (setCurrentCity) {
            this.currentCity.value = city;
            LocalCache.cacheItem(`current-city`, city);
        }
        return city;
    }
}

export default new CityApi();
