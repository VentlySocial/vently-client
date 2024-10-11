import { ApiClient, Service } from '../utils/apiClient';
import { TicketTier } from '../models/ticketTier';
import { Currency } from '../models/currency';
import BaseApi from './baseApi';

export class PaymentsApi extends BaseApi {
    constructor() {
        super(Service.EVENTS);
    }

    public async setup(): Promise<void> {
        // No setup needed
    }

    public async createTicketTier(eventUuid: string, ticketTierData: Partial<TicketTier>): Promise<TicketTier> {
        return await this.apiClient.post<TicketTier>(`/events/${eventUuid}/ticket-tiers`, ticketTierData);
    }

    public async getTicketTiers(eventUuid: string, abortController?: AbortController): Promise<TicketTier[] | null> {
        return await this.apiClient.get<TicketTier[]>(`/events/${eventUuid}/ticket-tiers`, abortController);
    }

    public async deleteTicketTier(ticketTierId: number): Promise<void> {
        await this.apiClient.delete(`/ticket-tiers/${ticketTierId}`, {});
    }

    public async getCurrencies(abortController?: AbortController): Promise<Currency[] | null> {
        return await this.apiClient.get<Currency[]>('/currencies', abortController);
    }
}

export default new PaymentsApi();
