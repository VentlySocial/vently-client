export declare enum Service {
    USER_DATA = "userData",
    EVENTS = "events",
    IMAGES = "images",
    NOTIFICATION = "notification"
}
export declare class ApiClient {
    private service;
    private axiosInstance;
    constructor(service: Service);
    private getPort;
    private getBaseUrl;
    private populateHeaders;
    get<T>(path: string, abortController?: AbortController): Promise<T | null>;
    post<T>(path: string, data: any): Promise<T>;
    postWithoutResponse(path: string, data: any): Promise<void>;
    put<T>(path: string, data: any): Promise<T>;
    putWithoutResponse(path: string, data: any): Promise<void>;
    delete(path: string, data: any): Promise<void>;
}
