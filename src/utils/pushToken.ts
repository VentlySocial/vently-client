import { CurrentStorage } from "./currentStorage.js";

export class PushToken {
    public static getToken(): string | null {
        return CurrentStorage.getStorage().getItem("pushToken");
    }

    public static setToken(token: string) {
        CurrentStorage.getStorage().setItem("pushToken", token);
    }
}

export default new PushToken();