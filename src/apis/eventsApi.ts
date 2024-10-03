import { ApiClient, Service } from "../utils/apiClient";
import { NewEvent } from "../models/newEvent";
import { Event } from "../models/event";
export class EventsApi {
    private apiClient: ApiClient;

    constructor() {
        this.apiClient = new ApiClient(Service.EVENTS);
    }

    // Creates a new event
    public async createEvent(newEvent: NewEvent): Promise<Event> {
        return await this.apiClient.post('/events', newEvent);
    }

    // Updates an event
    public async updateEvent(uuid: string, updateData: Event): Promise<Event> {
        return await this.apiClient.put(`/events/${uuid}`, updateData);
    }

    // Deletes an event
    public async deleteEvent(uuid: string): Promise<void> {
        return await this.apiClient.delete(`/events/${uuid}`, {});
    }

    // Gets an event by uuid
    public async getEvent(uuid: string, abortController?: AbortController): Promise<Event | null> {
        return await this.apiClient.get(`/events/${uuid}`, abortController);
    }

    // Gets the current user's events
    public async getUserEvents(abortController?: AbortController): Promise<Event[] | null> {
        return await this.apiClient.get('/events/user', abortController);
    }

    // RSVPs to an event
    public async rsvp(eventUuid: string): Promise<any> {
        return await this.apiClient.put(`/events/${eventUuid}/rsvps`, {});
    }

    // Gets the RSVPs for an event
    public async getRsvpsByEvent(eventUuid: string, abortController?: AbortController): Promise<any> {
        return await this.apiClient.get(`/events/${eventUuid}/rsvps`, abortController);
    }

    // Gets the RSVP requests for an event
    public async getRsvpRequestsByEvent(eventUuid: string, abortController?: AbortController): Promise<any> {
        return await this.apiClient.get(`/events/${eventUuid}/requests`, abortController);
    }

    public async removeRsvpRequest(eventId: string, userId: string): Promise<any> {
        return await this.apiClient.delete('/rsvp-requests', { eventId, userId });
    }

    // Responds to an RSVP request
    public async respondToRsvpRequest(eventUuid: string, userId: string, accept: boolean): Promise<any> {
        return await this.apiClient.put(`/events/${eventUuid}/requests/${userId}`, { status: accept ? 'accepted' : 'rejected' });
    }

    // Gets events attending upcoming
    public async getAttendingEvents(params: {
        limit?: number;
        offset?: number;
        categoryId?: number;
        keyword?: string;
        past?: boolean;
        cityId?: string;
    }, abortController?: AbortController): Promise<Event[] | null> {
        return await this.getEvents({ ...params, attending: true }, abortController);
    }

    // Gets events attended in the past
    public async getPastAttendedEvents(params: {
        limit?: number;
        offset?: number;
        categoryId?: number;
        keyword?: string;
        cityId?: string;
    }, abortController?: AbortController): Promise<Event[] | null> {
        return await this.getEvents({ ...params, attending: true, past: true }, abortController);
    }

    // Gets events hosting upcoming
    public async getHostingEvents(params: {
        limit?: number;
        offset?: number;
        categoryId?: number;
        keyword?: string;
        past?: boolean;
        cityId?: string;
    }, abortController?: AbortController): Promise<Event[] | null> {
        return await this.getEvents({ ...params, hosting: true }, abortController);
    }

    // Gets events hosted in the past
    public async getPastHostedEvents(params: {
        limit?: number;
        offset?: number;
        categoryId?: number;
        keyword?: string;
        cityId?: string;
    }, abortController?: AbortController): Promise<Event[] | null> {
        return await this.getEvents({ ...params, hosting: true, past: true }, abortController);
    }

    // Gets events
    public async getEvents(params: {
        limit?: number;
        offset?: number;
        attending?: boolean;
        hosting?: boolean;
        categoryId?: number;
        keyword?: string;
        past?: boolean;
        cityId?: string;
    }, abortController?: AbortController): Promise<Event[] | null> {
        const queryParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined) {
                queryParams.append(key, value.toString());
            }
        });
        return await this.apiClient.get(`/events?${queryParams.toString()}`, abortController);
    }
}

export default new EventsApi();
