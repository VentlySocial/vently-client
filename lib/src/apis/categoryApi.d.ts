import { Category } from '../models/category';
export declare class CategoryApi {
    private apiClient;
    constructor();
    getCategories(abortController?: AbortController): Promise<Category[] | null>;
}
