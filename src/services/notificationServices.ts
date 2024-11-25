import { ServerEventActionParams } from "../models/ventlyNotification.js";
import { VentlyNotification } from "../models/ventlyNotification.js";
import { VentlyNotificationActionType, VentlyNotificationButton } from "../models/ventlyNotification.js";
import { VentlyNotificationButtonActionType } from "../models/ventlyNotification.js";
import { VentlyClient } from "../ventlyClient.js";

export class NotificationService {

    public getButtonsForNotification(notification: VentlyNotification): VentlyNotificationButton[] {

        const buttons: VentlyNotificationButton[] = [];

        if (!notification.actionTypeId) {
            buttons.push({
                notification: notification,
                isPrimary: true,
                text: 'Clear',
                actionType: VentlyNotificationButtonActionType.CLEAR_NOTIFICATION,
                paramId: notification.id
            });
        } else {
            switch (notification.actionTypeId) {
                case VentlyNotificationActionType.INVITE:
                    buttons.push({
                        notification: notification,
                        isPrimary: true,
                        text: 'View Event',
                        actionType: VentlyNotificationButtonActionType.DEEP_LINK_EVENT,
                        paramId: notification.actionEntityId
                    });
                    break;
                case VentlyNotificationActionType.NEW_FOLLOW:
                    buttons.push({
                        notification: notification,
                        isPrimary: true,
                        text: 'View Profile',
                        actionType: VentlyNotificationButtonActionType.DEEP_LINK_PROFILE,
                        paramId: notification.actionEntityId
                    });
                    break;
                case VentlyNotificationActionType.NEW_RSVP:
                    buttons.push({
                        notification: notification,
                        isPrimary: true,
                        text: 'View Event',
                        actionType: VentlyNotificationButtonActionType.DEEP_LINK_EVENT,
                        paramId: notification.actionEntityId
                    });
                    buttons.push({
                        notification: notification,
                        isPrimary: true,
                        text: 'View Profile',
                        actionType: VentlyNotificationButtonActionType.DEEP_LINK_PROFILE,
                        paramId: notification.secondaryActionEntityId
                    });
                    break;
                case VentlyNotificationActionType.NEW_RSVP_REQUEST:
                    buttons.push({
                        notification: notification,
                        isPrimary: false,
                        text: 'View Profile',
                        actionType: VentlyNotificationButtonActionType.DEEP_LINK_PROFILE,
                        paramId: notification.actionEntityId
                    });
                    buttons.push({
                        notification: notification,
                        isPrimary: true,
                        text: 'Approve',
                        actionType: VentlyNotificationButtonActionType.SERVER_EVENT,
                        actionParam: ServerEventActionParams.APPROVE_RSVP_REQUEST,
                        paramId: notification.actionEntityId,
                        secondaryParamId: notification.secondaryActionEntityId
                    });
                    buttons.push({
                        notification: notification,
                        isPrimary: true,
                        text: 'Reject',
                        actionType: VentlyNotificationButtonActionType.SERVER_EVENT,
                        actionParam: ServerEventActionParams.REJECT_RSVP_REQUEST,
                        paramId: notification.actionEntityId,
                        secondaryParamId: notification.secondaryActionEntityId
                    });
                    break;
                case VentlyNotificationActionType.RSVP_REQUEST_ACCEPTED:
                case VentlyNotificationActionType.RSVP_REQUEST_REJECTED:
                case VentlyNotificationActionType.EVENT_UPDATED:

                    buttons.push({
                        notification: notification,
                        isPrimary: true,
                        text: 'View Event',
                        actionType: VentlyNotificationButtonActionType.DEEP_LINK_EVENT,
                        paramId: notification.actionEntityId
                    });
                    break;
                case VentlyNotificationActionType.FOLLOWER_EVENT_CREATED:
                    buttons.push({
                        notification: notification,
                        isPrimary: true,
                        text: 'View Event',
                        actionType: VentlyNotificationButtonActionType.DEEP_LINK_EVENT,
                        paramId: notification.actionEntityId
                    });
                    buttons.push({
                        notification: notification,
                        isPrimary: false,
                        text: 'View Profile',
                        actionType: VentlyNotificationButtonActionType.DEEP_LINK_PROFILE,
                        paramId: notification.secondaryActionEntityId
                    });
                    break;
                case VentlyNotificationActionType.FOLLOWER_RSVP:
                    buttons.push({
                        notification: notification,
                        isPrimary: true,
                        text: 'View Event',
                        actionType: VentlyNotificationButtonActionType.DEEP_LINK_EVENT,
                        paramId: notification.actionEntityId
                    });
                    buttons.push({
                        notification: notification,
                        isPrimary: true,
                        text: 'View Profile',
                        actionType: VentlyNotificationButtonActionType.DEEP_LINK_PROFILE,
                        paramId: notification.secondaryActionEntityId
                    });
                    break;
                case VentlyNotificationActionType.COHOST_INVITATION:
                    buttons.push({
                        notification: notification,
                        isPrimary: false,
                        text: 'View Event',
                        actionType: VentlyNotificationButtonActionType.DEEP_LINK_EVENT,
                        paramId: notification.actionEntityId
                    });
                    buttons.push({
                        notification: notification,
                        isPrimary: true,
                        text: 'ACCEPT',
                        actionType: VentlyNotificationButtonActionType.SERVER_EVENT,
                        actionParam: ServerEventActionParams.APPROVE_COHOST_INVITATION,
                        paramId: notification.actionEntityId
                    });
                    buttons.push({
                        notification: notification,
                        isPrimary: true,
                        text: 'REJECT',
                        actionType: VentlyNotificationButtonActionType.SERVER_EVENT,
                        actionParam: ServerEventActionParams.REJECT_COHOST_INVITATION,
                        paramId: notification.actionEntityId
                    });
                    break;
                case VentlyNotificationActionType.COOWNER_INVITATION:
                        buttons.push({
                            notification: notification,
                            isPrimary: false,
                            text: 'View Community',
                            actionType: VentlyNotificationButtonActionType.DEEP_LINK_COMMUNITY,
                            paramId: notification.actionEntityId
                        });
                        buttons.push({
                            notification: notification,
                            isPrimary: true,
                            text: 'ACCEPT',
                            actionType: VentlyNotificationButtonActionType.SERVER_EVENT,
                            actionParam: ServerEventActionParams.APPROVE_COOWNER_INVITATION,
                            paramId: notification.actionEntityId
                        });
                        buttons.push({
                            notification: notification,
                            isPrimary: true,
                            text: 'REJECT',
                            actionType: VentlyNotificationButtonActionType.SERVER_EVENT,
                            actionParam: ServerEventActionParams.REJECT_COOWNER_INVITATION,
                            paramId: notification.actionEntityId
                        });
                        break;
    
                default:
                    buttons.push({
                        notification: notification,
                        isPrimary: true,
                        text: 'Clear',
                        actionType: VentlyNotificationButtonActionType.CLEAR_NOTIFICATION,
                        paramId: notification.id
                    });

            }
        }

        return buttons;


    }
    public async processButtonAction(button: VentlyNotificationButton) {
        switch (button.actionType) {
            case VentlyNotificationButtonActionType.SERVER_EVENT:
                switch (button.actionParam) {
                    case ServerEventActionParams.APPROVE_RSVP_REQUEST:
                        VentlyClient.Events.respondToRsvpRequest(button.paramId!, button.secondaryParamId!, true);
                        break;
                    case ServerEventActionParams.REJECT_RSVP_REQUEST:
                        VentlyClient.Events.respondToRsvpRequest(button.paramId!, button.secondaryParamId!, false);
                        break;
                    case ServerEventActionParams.APPROVE_COHOST_INVITATION:
                        VentlyClient.Events.respondToCoHostInvitation(button.paramId!, true);
                        break;
                    case ServerEventActionParams.REJECT_COHOST_INVITATION:
                        VentlyClient.Events.respondToCoHostInvitation(button.paramId!, false);
                        break;
                    case ServerEventActionParams.APPROVE_COOWNER_INVITATION:
                        VentlyClient.Organizations.respondToOwnerInvitation(button.paramId!, true);
                        break;
                    case ServerEventActionParams.REJECT_COOWNER_INVITATION:
                        VentlyClient.Organizations.respondToOwnerInvitation(button.paramId!, false);
                        break;
                }
                break;
        }

        VentlyClient.Notifications.deleteNotification(button.notification.id);
    }

}

export default new NotificationService();