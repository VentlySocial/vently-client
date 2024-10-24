import { Service } from '../utils/apiClient.js';
import BaseApi from './baseApi.js';
import { ContactList } from '../models/contactList.js';

export class ContactsApi extends BaseApi {
    constructor() {
        super(Service.EVENTS);
    }

    public setup() {
        
    }

    public async getContactLists(abortController?: AbortController): Promise<ContactList[] | null> {
        return await this.apiClient.get<ContactList[]>('/contacts', abortController);
    }
}

export default new ContactsApi();
