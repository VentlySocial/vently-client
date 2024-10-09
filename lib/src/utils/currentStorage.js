export class CurrentStorage {
    static storage;
    static initialize(storage) {
        this.storage = storage;
    }
    static getStorage() {
        return this.storage;
    }
}
