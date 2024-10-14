import { StorageInterface } from './storageInterface.js';

export class MockLocalStorage implements StorageInterface {


private storage: Record<string, string> = {};

  getItem(key: string): string | null {
    return this.storage[key] || null;
  }
  setItem(key: string, value: string): void{
    this.storage[key] = value;
  }
  removeItem(key: string): void {
    delete this.storage[key];
  }
}