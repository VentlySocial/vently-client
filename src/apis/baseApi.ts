import { ApiClient, Service } from "../utils/apiClient";


export abstract class BaseApi {
    protected apiClient: ApiClient;

    constructor(service: Service) {
        this.apiClient = new ApiClient(service);
    }

    public abstract setup(): Promise<void>;
}

export default BaseApi;