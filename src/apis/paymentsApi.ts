import { ApiClient, Service } from '../utils/apiClient';
import { TicketTier } from '../models/ticketTier';
import { Currency } from '../models/currency';

export class PaymentsApi {
    private apiClient: ApiClient;

    constructor() {
        this.apiClient = new ApiClient(Service.EVENTS);
    }

    public async createTicketTier(eventUuid: string, ticketTierData: Partial<TicketTier>): Promise<TicketTier> {
        return await this.apiClient.post<TicketTier>(`/events/${eventUuid}/ticket-tiers`, ticketTierData);
    }

    public async getTicketTiers(eventUuid: string): Promise<TicketTier[]> {
        return await this.apiClient.get<TicketTier[]>(`/events/${eventUuid}/ticket-tiers`);
    }

    public async deleteTicketTier(ticketTierId: number): Promise<void> {
        await this.apiClient.delete(`/ticket-tiers/${ticketTierId}`, {});
    }

    public async getCurrencies(): Promise<Currency[]> {
        return await this.apiClient.get<Currency[]>('/currencies');
    }
}

export default new PaymentsApi();
