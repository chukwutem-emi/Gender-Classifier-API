export interface GenderizeResponse {
    probability : number;
    name        : string;
    gender      : string | null;
    count       : number;
};