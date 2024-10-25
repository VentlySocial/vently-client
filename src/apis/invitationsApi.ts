import { Service } from '../utils/apiClient.js';
import BaseApi from './baseApi.js';
import { Invitation } from '../models/invitation.js';

export class InvitationsApi extends BaseApi {
    constructor() {
        super(Service.EVENTS);
    }

    public setup() {
        
    }

    public async getInvitations(eventId: string, abortController?: AbortController): Promise<Invitation[] | null> {
        return await this.apiClient.get<Invitation[]>(`/events/${eventId}/invites`, abortController);
    }

    public async createInvitationByEmailAndPhoneNumber(eventId: string, firstName: string, lastName: string, email: string, phoneNumber?: string) {
        return await this.apiClient.post<Invitation>(`/events/${eventId}/invites`, { firstName, lastName, email, phoneNumber });
    }

    public async createInvitationByUserId(eventId: string, userId: string) {
        return await this.apiClient.post<Invitation>(`/events/${eventId}/invites`, { userId });
    }

}

export default new InvitationsApi();
