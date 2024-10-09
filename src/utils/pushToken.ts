import { CurrentStorage } from "./currentStorage";

export class PushToken {
    public static async getToken(): Promise<string | null> {
        return await CurrentStorage.getStorage().getItem("pushToken");
    }

    public static async setToken(token: string) {
        await CurrentStorage.getStorage().setItem("pushToken", token);
    }
}

export default new PushToken();