import { CurrentStorage } from "./currentStorage";
export class AuthToken {
    static async isAuthenticated() {
        const token = await CurrentStorage.getStorage().getItem("jwtToken");
        if (token && token !== null) {
            return true;
        }
        return false;
    }
    static async getToken() {
        return await CurrentStorage.getStorage().getItem("jwtToken");
    }
    static async setToken(token) {
        await CurrentStorage.getStorage().setItem("jwtToken", token);
    }
    static async removeToken() {
        await CurrentStorage.getStorage().removeItem("jwtToken");
    }
}
export default new AuthToken();
