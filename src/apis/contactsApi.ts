import { Service } from '../utils/apiClient.js';
import BaseApi from './baseApi.js';
import { ContactList } from '../models/contactList.js';
import { SimpleUser } from '../models/simpleUser.js';

export class ContactsApi extends BaseApi {
    constructor() {
        super(Service.EVENTS);
    }

    public setup() {
        
    }

    public async getContacts(eventId: string, abortController?: AbortController): Promise<SimpleUser[] | null> {
        return await this.apiClient.get<SimpleUser[]>(`/events/${eventId}/contacts`, abortController);
    }
}

export default new ContactsApi();
