import { CurrentStorage } from "./currentStorage";

export class AuthToken {
    public static async isAuthenticated() {
        const token = await CurrentStorage.getStorage().getItem("jwtToken");
        if (token && token !== null) {
            return true;
        }
        return false;
    }

    public static async getToken(): Promise<string | null> {
        return await CurrentStorage.getStorage().getItem("jwtToken");
    }

    public static async setToken(token: string) {
        await CurrentStorage.getStorage().setItem("jwtToken", token);
    }

    public static async removeToken() {
        await CurrentStorage.getStorage().removeItem("jwtToken");
    }
}

export default new AuthToken();