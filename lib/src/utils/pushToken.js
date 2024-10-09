import { CurrentStorage } from "./currentStorage";
export class PushToken {
    static async getToken() {
        return await CurrentStorage.getStorage().getItem("pushToken");
    }
    static async setToken(token) {
        await CurrentStorage.getStorage().setItem("pushToken", token);
    }
}
export default new PushToken();
