import storage from "./storage";

export class AuthToken {
    public static async isAuthenticated() {
        const token = await storage.getItem("jwtToken");
        if (token && token !== null) {
            return true;
        }
        return false;
    }

    public static async getToken(): Promise<string | null> {
        return await storage.getItem("jwtToken");
    }

    public static async setToken(token: string) {
        await storage.setItem("jwtToken", token);
    }

    public static async removeToken() {
        await storage.removeItem("jwtToken");
    }
}

export default new AuthToken();