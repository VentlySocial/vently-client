import axios from 'axios';
import { Configs } from './configs';
import { AuthToken } from './authToken';
export var Service;
(function (Service) {
    Service["USER_DATA"] = "userData";
    Service["EVENTS"] = "events";
    Service["IMAGES"] = "images";
    Service["NOTIFICATION"] = "notification";
})(Service || (Service = {}));
export class ApiClient {
    service;
    axiosInstance;
    constructor(service) {
        this.service = service;
        this.axiosInstance = axios.create({
            baseURL: this.getBaseUrl(),
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }
    getPort() {
        switch (this.service) {
            case Service.USER_DATA:
                return Configs.USER_DATA_SERVICE_PORT;
            case Service.EVENTS:
                return Configs.EVENTS_SERVICE_PORT;
            case Service.IMAGES:
                return Configs.IMAGES_SERVICE_PORT;
            case Service.NOTIFICATION:
                return Configs.NOTIFICATION_SERVICE_PORT;
        }
    }
    getBaseUrl() {
        const port = this.getPort();
        if (port == 443) {
            return `${Configs.BASE_URL}`;
        }
        return `${Configs.BASE_URL}:${port}`;
    }
    async populateHeaders() {
        if (await AuthToken.isAuthenticated()) {
            this.axiosInstance.defaults.headers['Authorization'] = `Bearer ${await AuthToken.getToken()}`;
        }
        else {
            delete this.axiosInstance.defaults.headers['Authorization'];
        }
        this.axiosInstance.defaults.headers['X-Client-Version'] = Configs.CLIENT_VERSION;
    }
    async get(path, abortController) {
        try {
            await this.populateHeaders();
            const response = await this.axiosInstance.get(path, { signal: abortController?.signal });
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
    async post(path, data) {
        await this.populateHeaders();
        const response = await this.axiosInstance.post(path, data);
        if (response.status !== 201 && response.status !== 200) {
            if (response.status === 401) {
                AuthToken.removeToken();
            }
            throw new Error(`Failed to post data: ${response.statusText}`);
        }
        return response.data;
    }
    async postWithoutResponse(path, data) {
        await this.populateHeaders();
        const response = await this.axiosInstance.post(path, data);
        if (response.status !== 201 && response.status !== 200) {
            if (response.status === 401) {
                AuthToken.removeToken();
            }
            throw new Error(`Failed to post data: ${response.data.error}`);
        }
    }
    async put(path, data) {
        await this.populateHeaders();
        const response = await this.axiosInstance.put(path, data);
        if (response.status !== 201 && response.status !== 200) {
            if (response.status === 401) {
                AuthToken.removeToken();
            }
            throw new Error(`Failed to put data: ${response.statusText}`);
        }
        return response.data;
    }
    async putWithoutResponse(path, data) {
        await this.populateHeaders();
        const response = await this.axiosInstance.put(path, data);
        if (response.status !== 201 && response.status !== 200) {
            if (response.status === 401) {
                AuthToken.removeToken();
            }
            throw new Error(`Failed to put data: ${response.statusText}`);
        }
    }
    async delete(path, data) {
        await this.populateHeaders();
        const response = await this.axiosInstance.delete(path, data);
        if (response.status !== 201 && response.status !== 200) {
            if (response.status === 401) {
                AuthToken.removeToken();
            }
            throw new Error(`Failed to delete data: ${response.statusText}`);
        }
    }
}
