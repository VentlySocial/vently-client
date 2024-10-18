declare module "geolocation" {
    export function getCurrentPosition(success: (position: Position) => void, error: (error: PositionError) => void, options?: PositionOptions): void;
    export function createWatcher(options?: PositionOptions): Watcher;
}
