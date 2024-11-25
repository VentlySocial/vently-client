export interface VentlyNotification {
    id: string;
    message: string;
    isRead: boolean;
    notificationTimestamp: Date;
    actionTypeId?: VentlyNotificationActionType;
    actionEntityId?: string;
    secondaryActionEntityId?: string;
}

export interface VentlyNotificationResponse {
    data: VentlyNotification[] | null;
    success: boolean;
}

export enum VentlyNotificationActionType {
    NEW_FOLLOW = 1,
    NEW_RSVP = 2,
    NEW_RSVP_REQUEST = 3,
    RSVP_REQUEST_ACCEPTED = 4,
    RSVP_REQUEST_REJECTED = 5,
    EVENT_UPDATED = 6,
    FOLLOWER_EVENT_CREATED = 8,
    FOLLOWER_RSVP = 9,
    GENERAL_MESSAGE = 10,
    INVITE = 11,
    COHOST_INVITATION = 12,
    COOWNER_INVITATION = 13
}

export enum VentlyNotificationButtonActionType {
    CLEAR_NOTIFICATION = 1,
    DEEP_LINK_PROFILE = 2,
    DEEP_LINK_EVENT = 3,
    SERVER_EVENT = 4,
    DEEP_LINK_COMMUNITY = 5
}

export enum ServerEventActionParams {
    APPROVE_RSVP_REQUEST = "approve-rsvp-request",
    REJECT_RSVP_REQUEST = "reject-rsvp-request",
    APPROVE_COHOST_INVITATION = "approve-cohost-invitation",
    REJECT_COHOST_INVITATION = "reject-cohost-invitation",
    APPROVE_COOWNER_INVITATION = "approve-coowner-invitation",
    REJECT_COOWNER_INVITATION = "reject-coowner-invitation"
}

export interface VentlyNotificationButton {
    notification: VentlyNotification;
    isPrimary: boolean;
    text: string;
    actionType: VentlyNotificationButtonActionType;
    paramId?: string;
    secondaryParamId?: string;
    actionParam?: ServerEventActionParams;
}