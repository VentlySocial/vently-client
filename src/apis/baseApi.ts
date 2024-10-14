import { ApiClient, Service } from "../utils/apiClient.js";


export abstract class BaseApi {
    protected apiClient: ApiClient;

    constructor(service: Service) {
        this.apiClient = new ApiClient(service);
    }

    public abstract setup(): void;
}

export default BaseApi;