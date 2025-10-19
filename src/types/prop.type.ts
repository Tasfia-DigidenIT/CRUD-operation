import type { FormInstance } from "antd";
//import type { TBooking } from "./booking.type";
import type { TBooking } from './booking.type';


export type AddModalProps = {
    handleCancel: () => void;
    isModalOpen: boolean;
    setNewBookingData:  React.Dispatch<React.SetStateAction<TBooking[]>>
 //   onSubmit?: (values: TBooking) => void;
}

export type TBookingForm = {
    onFinish: (values: TBooking) => void;
    form: FormInstance<TBooking>;
    handleCancel: () => void;
}

export type TBookingTable = {
  data: TBooking[];
  newBookingData: TBooking[];
      // Add a function to update the main data array
    updateBookingInTable: (updatedBooking: TBooking) => void; // New prop for updating
    deleteBookingFromTable: (bookingId: string) => void; // New prop for deleting

}

export type TBookingCardProps = {
  totalBooking: number;
  setNewBookingData: React.Dispatch<React.SetStateAction<TBooking[]>>
}


// NEW: Props for the Booking Details Modal
export type BookingDetailsModalProps = {
    isModalOpen: boolean;
    handleCancel: () => void;
    bookingDetails: TBooking | null; // The booking object to display
}

// NEW: Props for the Edit Booking Modal
export type EditBookingModalProps = {
    isModalOpen: boolean;
    handleCancel: () => void;
    bookingToEdit: TBooking | null; // The booking object to edit
    onUpdate: (updatedBooking: TBooking) => void; // Callback after update
}