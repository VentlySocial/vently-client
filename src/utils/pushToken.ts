export class PushToken {
    public getToken(): string {
        return localStorage.getItem("pushToken")!;
    }

    public setToken(token: string) {
        localStorage.setItem("pushToken", token);
    }
}

export default new PushToken();