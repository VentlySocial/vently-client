import storage from "./storage";

export class PushToken {
    public static async getToken(): Promise<string | null> {
        return await storage.getItem("pushToken");
    }

    public static async setToken(token: string) {
        await storage.setItem("pushToken", token);
    }
}

export default new PushToken();