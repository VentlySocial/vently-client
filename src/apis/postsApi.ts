import { ApiClient, Service } from '../utils/apiClient.js';
import { Post } from '../models/post.js';
import { NewPost } from '../models/newPost.js';
import BaseApi from './baseApi.js';

export class PostsApi extends BaseApi {
    constructor() {
        super(Service.EVENTS);
    }

    public setup() {
        // No setup needed
    }

    public async createCityPost(cityUuid: string, newPost: NewPost): Promise<Post> {
        return await this.apiClient.post<Post>(`/cities/${cityUuid}/posts`, newPost);
    }

    public async createEventPost(eventUuid: string, newPost: NewPost): Promise<Post> {
        return await this.apiClient.post<Post>(`/events/${eventUuid}/posts`, newPost);
    }

    public async createOrganizationPost(organizationUuid: string, newPost: NewPost): Promise<Post> {
        return await this.apiClient.post<Post>(`/organizations/${organizationUuid}/posts`, newPost);
    }

    public async createPostComment(postUuid: string, newPost: NewPost): Promise<Post> {
        return await this.apiClient.post<Post>(`/posts/${postUuid}/comments`, newPost);
    }

    public async getPostById(uuid: string, abortController?: AbortController): Promise<Post | null> {
        return await this.apiClient.get<Post>(`/posts/${uuid}`, abortController);
    }

    public async deletePost(uuid: string): Promise<void> {
        await this.apiClient.delete(`/posts/${uuid}`, {});
    }

    public async getPostsByCity(cityUuid: string, limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<Post[] | null> {
        return await this.apiClient.get<Post[]>(`/cities/${cityUuid}/posts?limit=${limit}&offset=${offset}`, abortController);
    }

    public async getTrendingPostsByCity(cityUuid: string, limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<Post[] | null> {
        return await this.apiClient.get<Post[]>(`/cities/${cityUuid}/posts/trending?limit=${limit}&offset=${offset}`, abortController);
    }

    public async getPostsByEvent(eventUuid: string, limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<Post[] | null> {
        return await this.apiClient.get<Post[]>(`/events/${eventUuid}/posts?limit=${limit}&offset=${offset}`, abortController);
    }

    public async getPostsByUser(userUuid: string, limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<Post[] | null> {
        return await this.apiClient.get<Post[]>(`/users/${userUuid}/posts?limit=${limit}&offset=${offset}`, abortController);
    }

    public async getPostsByOrganization(organizationUuid: string, limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<Post[] | null> {
        return await this.apiClient.get<Post[]>(`/organizations/${organizationUuid}/posts?limit=${limit}&offset=${offset}`, abortController);
    }

    public async likePost(postId: string) {
        return await this.apiClient.postWithoutResponse(`/posts/${postId}/likes`, {  });
    }

    public async unlikePost(postId: string) {
        return await this.apiClient.delete(`/posts/${postId}/likes`, {});
    }

    public async getPostComments(postUuid: string, limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<Post[] | null> {
        return await this.apiClient.get<Post[]>(`/posts/${postUuid}/comments?limit=${limit}&offset=${offset}`, abortController);
    }
}

export default new PostsApi();
