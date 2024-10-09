export var EventVisibility;
(function (EventVisibility) {
    EventVisibility[EventVisibility["PUBLIC"] = 0] = "PUBLIC";
    EventVisibility[EventVisibility["INVITE_ONLY"] = 1] = "INVITE_ONLY";
})(EventVisibility || (EventVisibility = {}));
export var RSVPType;
(function (RSVPType) {
    RSVPType[RSVPType["OPEN"] = 0] = "OPEN";
    RSVPType[RSVPType["REQUEST_TO_JOIN"] = 1] = "REQUEST_TO_JOIN";
})(RSVPType || (RSVPType = {}));
