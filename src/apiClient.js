"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiClient = exports.Service = void 0;
const axios_1 = __importDefault(require("axios"));
const configs_1 = require("./utils/configs");
const authToken_1 = require("./utils/authToken");
var Service;
(function (Service) {
    Service["USER_DATA"] = "userData";
    Service["EVENTS"] = "events";
    Service["IMAGES"] = "images";
    Service["NOTIFICATION"] = "notification";
})(Service || (exports.Service = Service = {}));
class ApiClient {
    constructor(service) {
        this.service = service;
        this.authToken = new authToken_1.AuthToken();
        this.axiosInstance = axios_1.default.create({
            baseURL: this.getBaseUrl(),
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }
    getPort() {
        switch (this.service) {
            case Service.USER_DATA:
                return configs_1.Configs.USER_DATA_SERVICE_PORT;
            case Service.EVENTS:
                return configs_1.Configs.EVENTS_SERVICE_PORT;
            case Service.IMAGES:
                return configs_1.Configs.IMAGES_SERVICE_PORT;
            case Service.NOTIFICATION:
                return configs_1.Configs.NOTIFICATION_SERVICE_PORT;
        }
    }
    getBaseUrl() {
        const port = this.getPort();
        if (port == 443) {
            return `https://${configs_1.Configs.BASE_URL}`;
        }
        return `http://${configs_1.Configs.BASE_URL}:${port}`;
    }
    populateHeaders() {
        return __awaiter(this, void 0, void 0, function* () {
            if (yield this.authToken.isAuthenticated()) {
                this.axiosInstance.defaults.headers['Authorization'] = `Bearer ${this.authToken.getToken()}`;
            }
            else {
                delete this.axiosInstance.defaults.headers['Authorization'];
            }
        });
    }
    get(path) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.populateHeaders();
            const response = yield fetch(path);
            if (response.status !== 200) {
                throw new Error(`Failed to fetch data: ${response.statusText}`);
            }
            return response.json();
        });
    }
}
exports.ApiClient = ApiClient;
