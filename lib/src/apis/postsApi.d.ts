import { Post } from '../models/post';
import { NewPost } from '../models/newPost';
export declare class PostsApi {
    private apiClient;
    constructor();
    createCityPost(cityUuid: string, newPost: NewPost): Promise<Post>;
    createEventPost(eventUuid: string, newPost: NewPost): Promise<Post>;
    createPostComment(postUuid: string, newPost: NewPost): Promise<Post>;
    getPostById(uuid: string, abortController?: AbortController): Promise<Post | null>;
    deletePost(uuid: string): Promise<void>;
    getPostsByCity(cityUuid: string, limit?: number, offset?: number, abortController?: AbortController): Promise<Post[] | null>;
    getPostsByEvent(eventUuid: string, limit?: number, offset?: number, abortController?: AbortController): Promise<Post[] | null>;
    getPostsByUser(userUuid: string, limit?: number, offset?: number, abortController?: AbortController): Promise<Post[] | null>;
    likePost(postId: string): Promise<void>;
    unlikePost(postId: string): Promise<void>;
    getPostComments(postUuid: string, limit?: number, offset?: number, abortController?: AbortController): Promise<Post[] | null>;
}
declare const _default: PostsApi;
export default _default;
