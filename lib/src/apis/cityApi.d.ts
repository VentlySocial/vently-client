import { City } from '../models/city';
import { Point } from '../models/point';
export declare class CityApi {
    private apiClient;
    constructor();
    getCityById(uuid: string, abortController?: AbortController): Promise<City | null>;
    getAllCities(limit?: number, offset?: number, abortController?: AbortController): Promise<City[] | null>;
    getCityByLocation(location: Point, abortController?: AbortController): Promise<City | null>;
    getDefaultCity(abortController?: AbortController): Promise<City | null>;
}
declare const _default: CityApi;
export default _default;
