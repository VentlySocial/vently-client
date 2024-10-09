import { StorageInterface } from './storageInterface';

export class MockLocalStorage implements StorageInterface {


private storage: Record<string, string> = {};

  getItem(key: string): Promise<string | null> {
    return Promise.resolve(this.storage[key] || null);
  }
  setItem(key: string, value: string): Promise<void> {
    this.storage[key] = value;
    return Promise.resolve();
  }
  removeItem(key: string): Promise<void> {
    delete this.storage[key];
    return Promise.resolve();
  }
}