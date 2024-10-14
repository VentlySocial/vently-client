import { CurrentStorage } from "./currentStorage.js";

export class AuthToken {
    public static isAuthenticated() {
        const token = CurrentStorage.getStorage().getItem("jwtToken");
        if (token && token !== null) {
            return true;
        }
        return false;
    }

    public static getToken(): string | null {
        return CurrentStorage.getStorage().getItem("jwtToken");
    }

    public static setToken(token: string) {
        CurrentStorage.getStorage().setItem("jwtToken", token);
    }

    public static removeToken() {
        CurrentStorage.getStorage().removeItem("jwtToken");
    }
}

export default new AuthToken();