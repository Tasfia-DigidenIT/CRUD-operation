import type { Dayjs } from "dayjs";

export type TBookingStatus = 'CONFIRMED' | 'PENDING' | 'CANCELLED';
export type TPaymentStatus = 'PAID' | 'PENDING' | 'REFUNDED';

export type TBooking = {
    bookingID: string;
    passengerName: string;
//route: string;
    bookingStatus: TBookingStatus;
    departure: string | Dayjs;
    busNumber: string;
    contact: string;
    originCity: string;
    destinationCity: string;
    seatNumber: string;
    driverName: string;
    paymentStatus: TPaymentStatus;
    specialRequests?: string;
}