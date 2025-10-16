import { start } from './../../node_modules/effect/src/internal/schedule/intervals';

export interface Api {
    start(port: number): void;
}