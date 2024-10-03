export class AuthToken {
    
    public async isAuthenticated() {
        const token = localStorage.getItem("jwtToken");
        if (token) {
            return true;
        }
        return false;
    }

    public getToken(): string {
        return localStorage.getItem("jwtToken")!;
    }

    public setToken(token: string) {
        localStorage.setItem("jwtToken", token);
    }

    public removeToken() {
        localStorage.removeItem("jwtToken");
    }
}

export default new AuthToken();