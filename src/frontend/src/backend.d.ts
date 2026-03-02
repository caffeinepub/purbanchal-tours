import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Inquiry {
    id: bigint;
    serviceType: string;
    name: string;
    email: string;
    message: string;
    timestamp: bigint;
    phone: string;
}
export interface Package {
    id: bigint;
    durationDays: bigint;
    destination: string;
    name: string;
    description: string;
    inclusions: Array<string>;
    imageUrl: string;
    priceUSD: bigint;
}
export interface Vehicle {
    id: bigint;
    model: string;
    vehicleType: string;
    name: string;
    available: boolean;
    pricePerDay: bigint;
    imageUrl: string;
    capacityOrCC: string;
}
export interface Hotel {
    id: bigint;
    pricePerNight: bigint;
    name: string;
    amenities: Array<string>;
    imageUrl: string;
    rating: string;
    location: string;
}
export interface backendInterface {
    getHotels(): Promise<Array<Hotel>>;
    getInquiries(): Promise<Array<Inquiry>>;
    getPackages(): Promise<Array<Package>>;
    getVehicles(): Promise<Array<Vehicle>>;
    submitInquiry(name: string, email: string, phone: string, serviceType: string, message: string, timestamp: bigint): Promise<boolean>;
}
