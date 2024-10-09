import { ApiClient, Service } from '../utils/apiClient';
export class PaymentsApi {
    apiClient;
    constructor() {
        this.apiClient = new ApiClient(Service.EVENTS);
    }
    async createTicketTier(eventUuid, ticketTierData) {
        return await this.apiClient.post(`/events/${eventUuid}/ticket-tiers`, ticketTierData);
    }
    async getTicketTiers(eventUuid, abortController) {
        return await this.apiClient.get(`/events/${eventUuid}/ticket-tiers`, abortController);
    }
    async deleteTicketTier(ticketTierId) {
        await this.apiClient.delete(`/ticket-tiers/${ticketTierId}`, {});
    }
    async getCurrencies(abortController) {
        return await this.apiClient.get('/currencies', abortController);
    }
}
export default new PaymentsApi();
