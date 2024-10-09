import { ApiClient, Service } from "../utils/apiClient";
export class EventsApi {
    apiClient;
    constructor() {
        this.apiClient = new ApiClient(Service.EVENTS);
    }
    // Creates a new event
    async createEvent(newEvent) {
        return await this.apiClient.post('/events', newEvent);
    }
    // Updates an event
    async updateEvent(uuid, updateData) {
        return await this.apiClient.put(`/events/${uuid}`, updateData);
    }
    // Deletes an event
    async deleteEvent(uuid) {
        return await this.apiClient.delete(`/events/${uuid}`, {});
    }
    // Gets an event by uuid
    async getEvent(uuid, abortController) {
        return await this.apiClient.get(`/events/${uuid}`, abortController);
    }
    // RSVP to an event
    async rsvp(eventUuid) {
        return await this.apiClient.putWithoutResponse(`/events/${eventUuid}/rsvps`, {});
    }
    // Gets the RSVPs for an event
    async getRsvpsByEvent(eventUuid, abortController) {
        return await this.apiClient.get(`/events/${eventUuid}/rsvps`, abortController);
    }
    // Gets the RSVP requests for an event
    async getRsvpRequestsByEvent(eventUuid, abortController) {
        return await this.apiClient.get(`/events/${eventUuid}/requests`, abortController);
    }
    // Responds to an RSVP request
    async respondToRsvpRequest(eventUuid, userId, accept) {
        return await this.apiClient.putWithoutResponse(`/events/${eventUuid}/requests/${userId}`, { status: accept ? 'accepted' : 'rejected' });
    }
    // Gets events attending upcoming
    async getAttendingEvents(params, abortController) {
        return await this.getEvents({ ...params, attending: true }, abortController);
    }
    // Gets events attended in the past
    async getPastAttendedEvents(params, abortController) {
        return await this.getEvents({ ...params, attending: true, past: true }, abortController);
    }
    // Gets events hosting upcoming
    async getHostingEvents(params, abortController) {
        return await this.getEvents({ ...params, hosting: true }, abortController);
    }
    // Gets events hosted in the past
    async getPastHostedEvents(params, abortController) {
        return await this.getEvents({ ...params, hosting: true, past: true }, abortController);
    }
    // Gets events
    async getEvents(params, abortController) {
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
