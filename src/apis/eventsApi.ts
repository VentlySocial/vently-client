import { ApiClient, Service } from "../utils/apiClient";
import { NewEvent } from "../models/newEvent";

export class EventsApi {
    private apiClient: ApiClient;

    constructor() {
        this.apiClient = new ApiClient(Service.EVENTS);
    }

    public async createEvent(newEvent: NewEvent): Promise<any> {
        return await this.apiClient.post('/events', newEvent);
    }

    public async updateEvent(uuid: string, updateData: any): Promise<any> {
        return await this.apiClient.put(`/events/${uuid}`, updateData);
    }

    public async deleteEvent(uuid: string): Promise<void> {
        return await this.apiClient.delete(`/events/${uuid}`, {});
    }

    public async getEvent(uuid: string): Promise<any> {
        return await this.apiClient.get(`/events/${uuid}`);
    }

    public async getUserEvents(): Promise<any> {
        return await this.apiClient.get('/events/user');
    }

    public async rsvp(eventId: string, userId: string): Promise<any> {
        return await this.apiClient.post('/rsvp', { eventId, userId });
    }

    public async getRsvpsByEvent(eventId: string): Promise<any> {
        return await this.apiClient.get(`/rsvp/${eventId}`);
    }

    public async getRsvpRequestsByEvent(eventId: string): Promise<any> {
        return await this.apiClient.get(`/rsvp-requests/event/${eventId}`);
    }

    public async getRsvpRequestsByUser(userId: string): Promise<any> {
        return await this.apiClient.get(`/rsvp-requests/user/${userId}`);
    }

    public async removeRsvpRequest(eventId: string, userId: string): Promise<any> {
        return await this.apiClient.delete('/rsvp-requests', { eventId, userId });
    }

    public async respondToRsvpRequest(eventId: string, userId: string, status: string): Promise<any> {
        return await this.apiClient.post('/rsvp-requests/respond', { eventId, userId, status });
    }

    public async getEvents(params: {
        limit?: number;
        offset?: number;
        attending?: boolean;
        hosting?: boolean;
        categoryId?: number;
        keyword?: string;
        past?: boolean;
        cityId?: string;
    }): Promise<any> {
        const queryParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined) {
                queryParams.append(key, value.toString());
            }
        });
        return await this.apiClient.get(`/events?${queryParams.toString()}`);
    }
}

export default new EventsApi();
