import { ApiClient, Service } from '../utils/apiClient';
export class PostsApi {
    apiClient;
    constructor() {
        this.apiClient = new ApiClient(Service.EVENTS);
    }
    async createCityPost(cityUuid, newPost) {
        return await this.apiClient.post(`/cities/${cityUuid}/posts`, newPost);
    }
    async createEventPost(eventUuid, newPost) {
        return await this.apiClient.post(`/events/${eventUuid}/posts`, newPost);
    }
    async createPostComment(postUuid, newPost) {
        return await this.apiClient.post(`/posts/${postUuid}/comments`, newPost);
    }
    async getPostById(uuid, abortController) {
        return await this.apiClient.get(`/posts/${uuid}`, abortController);
    }
    async deletePost(uuid) {
        await this.apiClient.delete(`/posts/${uuid}`, {});
    }
    async getPostsByCity(cityUuid, limit = 10, offset = 0, abortController) {
        return await this.apiClient.get(`/cities/${cityUuid}/posts?limit=${limit}&offset=${offset}`, abortController);
    }
    async getPostsByEvent(eventUuid, limit = 10, offset = 0, abortController) {
        return await this.apiClient.get(`/events/${eventUuid}/posts?limit=${limit}&offset=${offset}`, abortController);
    }
    async getPostsByUser(userUuid, limit = 10, offset = 0, abortController) {
        return await this.apiClient.get(`/users/${userUuid}/posts?limit=${limit}&offset=${offset}`, abortController);
    }
    async likePost(postId) {
        return await this.apiClient.postWithoutResponse(`/posts/${postId}/likes`, {});
    }
    async unlikePost(postId) {
        return await this.apiClient.delete(`/posts/${postId}/likes`, {});
    }
    async getPostComments(postUuid, limit = 10, offset = 0, abortController) {
        return await this.apiClient.get(`/posts/${postUuid}/comments?limit=${limit}&offset=${offset}`, abortController);
    }
}
export default new PostsApi();
