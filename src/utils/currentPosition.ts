import { CurrentStorage } from "./currentStorage.js";
import { Point } from "../models/point.js";
import { getCurrentPosition } from "geolocation";
import { VentlyObservable } from "./ventlyObservable.js";

export class CurrentPosition {
    static readonly DEFAULT_POSITION: Point = { type: "Point", coordinates: [ -122.4194, 37.7749] };

    public setup() {
        const lp = this.getLastPosition();
        if (lp) {
            this.currentPosition.value = lp;
        }
        this.getCurrentPosition();
    }

    public readonly currentPosition = new VentlyObservable<Point | null>(null);

    public getLastPosition(): Point | null {
        const position = CurrentStorage.getStorage().getItem("currentPosition");
        if (position) {
            return JSON.parse(position) as Point;
        }
        return null;
    }

    public async getCurrentPosition() {
        getCurrentPosition((position) => {

            if (position && position.coords && position.coords.longitude && position.coords.latitude) {
                this.setPosition({ type: "Point", coordinates: [position.coords.longitude, position.coords.latitude] });
                this.currentPosition.value = { type: "Point", coordinates: [position.coords.longitude, position.coords.latitude] };
            } else {
                this.currentPosition.value = CurrentPosition.DEFAULT_POSITION;
            }
        }, (error) => {
            console.error(error);
        }, { enableHighAccuracy: false, timeout: 10000 });
    }

    public setPosition(position: Point) {
        CurrentStorage.getStorage().setItem("currentPosition", JSON.stringify(position));
    }
}

export default new CurrentPosition();