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
        return await this.apiClient.get<Invitation[]>(`/events/${eventId}/invitations`, abortController);
    }

    public async sendInvitationByEmail(eventId: string, firstName: string, lastName: string, email: string) {

    }

    public async lookupPhoneNumber(phoneNumber: string) {

    }

    public async sendInvitationByUserId(eventId: string, userId: string) {
    }
}

export default new InvitationsApi();
