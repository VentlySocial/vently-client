import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { Configs } from './configs';
import { AuthToken } from './authToken';
import { VentlyClient } from '../ventlyClient'

export enum Service {
    USER_DATA = 'userData',
    EVENTS = 'events',
    IMAGES = 'images',
    NOTIFICATION = 'notification'
}

export class ApiClient {
    private service: Service;
    private axiosInstance: AxiosInstance;

    constructor(service: Service) {
        this.service = service;
        this.axiosInstance = axios.create({
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }

    private getPort(): number {
        switch (this.service) {
            case Service.USER_DATA:
                return VentlyClient.Config.USER_DATA_SERVICE_PORT;
            case Service.EVENTS:
                return VentlyClient.Config.EVENTS_SERVICE_PORT;
            case Service.IMAGES:
                return VentlyClient.Config.IMAGES_SERVICE_PORT;
            case Service.NOTIFICATION:
                return VentlyClient.Config.NOTIFICATION_SERVICE_PORT;
        }
    }

    private getBaseUrl(): string {
        const port = this.getPort();
        if (port == 443) {
            return `${VentlyClient.Config.BASE_URL}`;
        }
        return `${VentlyClient.Config.BASE_URL}:${port}`;
    }

    private async populateHeaders() {
        if (await AuthToken.isAuthenticated()) {
            this.axiosInstance.defaults.headers['Authorization'] = `Bearer ${await AuthToken.getToken()}`;
        } else {
            delete this.axiosInstance.defaults.headers['Authorization'];
        }

        this.axiosInstance.defaults.headers['X-Client-Version'] = VentlyClient.Config.CLIENT_VERSION;
    }

    public async get<T>(path: string, abortController?: AbortController): Promise<T | null> {

        try {
            await this.populateHeaders();

            const response = await this.axiosInstance.get<any, AxiosResponse<T>>(this.getBaseUrl() + path, { signal: abortController?.signal });

            if (response.status !== 200) {
                if (response.status === 401) {
                    AuthToken.removeToken();
                }
                throw new Error(`Failed to get data: ${response.statusText}`);
            }

            return response.data;
        }
        catch (error) {
            if (!abortController?.signal.aborted) {
                throw error;
            }
        }
        return null;
    }

    public async post<T>(path: string, data: any): Promise<T> {

        await this.populateHeaders();

        const response = await this.axiosInstance.post<any, AxiosResponse<T>>(this.getBaseUrl() + path, data);

        if (response.status < 200 || response.status >= 300) {
            if (response.status === 401) {
                AuthToken.removeToken();
            }
            throw new Error(`Failed to post data: ${response.statusText}`);
        }

        return response.data;
    }

    public async postWithoutResponse(path: string, data: any) {

        await this.populateHeaders();

        const response = await this.axiosInstance.post(this.getBaseUrl() + path, data);

        if (response.status < 200 || response.status >= 300) {
            if (response.status === 401) {
                AuthToken.removeToken();
            }
            throw new Error(`Failed to post data: ${response.data.error}`);
        }
    }

    public async put<T>(path: string, data: any): Promise<T> {

        await this.populateHeaders();

        const response = await this.axiosInstance.put<any, AxiosResponse<T>>(this.getBaseUrl() + path, data);

        if (response.status < 200 || response.status >= 300) {
            if (response.status === 401) {
                AuthToken.removeToken();
            }
            throw new Error(`Failed to put data: ${response.statusText}`);
        }

        return response.data;
    }

    public async putWithoutResponse(path: string, data: any) {

        await this.populateHeaders();

        const response = await this.axiosInstance.put(this.getBaseUrl() + path, data);

        if (response.status < 200 || response.status >= 300) {
            if (response.status === 401) {
                AuthToken.removeToken();
            }
            throw new Error(`Failed to put data: ${response.statusText}`);
        }
    }

    public async delete(path: string, data: any) {

        await this.populateHeaders();

        const response = await this.axiosInstance.delete(this.getBaseUrl() + path, data);

        if (response.status < 200 || response.status >= 300) {
            if (response.status === 401) {
                AuthToken.removeToken();
            }
            throw new Error(`Failed to delete data: ${response.statusText}`);
        }
    }
}