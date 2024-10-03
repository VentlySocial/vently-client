import { ApiClient, Service } from '../utils/apiClient';
import { Post } from '../models/post';
import { NewPost } from '../models/newPost';

export class PostsApi {
    private apiClient: ApiClient;

    constructor() {
        this.apiClient = new ApiClient(Service.EVENTS);
    }

    public async createCityPost(cityUuid: string, newPost: NewPost): Promise<Post> {
        return await this.apiClient.post<Post>(`/cities/${cityUuid}/posts`, newPost);
    }

    public async createEventPost(eventUuid: string, newPost: NewPost): Promise<Post> {
        return await this.apiClient.post<Post>(`/events/${eventUuid}/posts`, newPost);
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

    public async getPostsByEvent(eventUuid: string, limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<Post[] | null> {
        return await this.apiClient.get<Post[]>(`/events/${eventUuid}/posts?limit=${limit}&offset=${offset}`, abortController);
    }

    public async getPostsByUser(userUuid: string, limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<Post[] | null> {
        return await this.apiClient.get<Post[]>(`/users/${userUuid}/posts?limit=${limit}&offset=${offset}`, abortController);
    }

    public async likePost(postId: number, userId: number): Promise<{ likeCount: number }> {
        return await this.apiClient.post<{ likeCount: number }>('/posts/like', { postId, userId });
    }

    public async unlikePost(postId: number, userId: number): Promise<{ likeCount: number }> {
        return await this.apiClient.post<{ likeCount: number }>('/posts/unlike', { postId, userId });
    }

    public async getPostComments(postUuid: string, limit: number = 10, offset: number = 0, abortController?: AbortController): Promise<Post[] | null> {
        return await this.apiClient.get<Post[]>(`/posts/${postUuid}/comments?limit=${limit}&offset=${offset}`, abortController);
    }
}

export default new PostsApi();
