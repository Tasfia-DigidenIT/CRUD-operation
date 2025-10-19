import { Form, Modal } from "antd";
import EditBookingForm from "../forms/EditBookingForm";
import type { TBooking } from "../../types/booking.type";
import { useEffect } from "react";
import type { EditBookingModalProps } from "../../types/prop.type";
import dayjs from "dayjs";

const EditBusBookingModel = ({ isModalOpen, bookingToEdit, handleCancel, onUpdate }: EditBookingModalProps) => {
    // const [form] = Form.useForm<TBookingFormValues>(); <--------------------------------------------------------
    const [form] = Form.useForm<TBooking>();

    // Use useEffect to set form values when the modal opens or bookingToEdit changes
    useEffect(() => {
        if (isModalOpen && bookingToEdit) {

            let departureDayjs: dayjs.Dayjs | undefined;

            // --- IMPORTANT CHANGE HERE ---
            // Use a type guard to ensure bookingToEdit.departure is a string
            if (typeof bookingToEdit.departure === 'string') {
                const [datePart, timePart] = bookingToEdit.departure.split('\n');
                // Parse the combined string into a Dayjs object using the exact format
                departureDayjs = dayjs(`${datePart} ${timePart}`, 'MMM DD, YYYY HH:mm');

                // Check if parsing was successful before using it
                if (!departureDayjs.isValid()) {
                    console.warn(`EditModal: Could not parse departure string "${bookingToEdit.departure}" into Dayjs. Setting to undefined.`);
                    departureDayjs = undefined; // Or handle as an error
                }
            } else if (dayjs.isDayjs(bookingToEdit.departure)) {
                // If by some chance it's already a Dayjs object (e.g., if you changed TBooking)
                departureDayjs = bookingToEdit.departure;
            } else {
                console.warn(`EditModal: bookingToEdit.departure is not a string or Dayjs object:`, bookingToEdit.departure);
                departureDayjs = undefined; // Default if unexpected type
            }
            form.setFieldsValue({
                ...bookingToEdit,
                departure: departureDayjs, // Set the Dayjs object for the DatePicker
            });
        } else if (!isModalOpen) {
            form.resetFields(); // Reset form when modal closes
        }
    }, [isModalOpen, bookingToEdit, form]);

    // const handleFormFinish = (values: TBookingFormValues) => {   <--------------------------------------------------------
    const handleFormFinish = (values: TBooking) => {
        // Format the departure Dayjs object back to a string
        let formattedDeparture: string = '';
        if (values.departure && dayjs.isDayjs(values.departure)) {
            const datePart = values.departure.format('MMM DD, YYYY');
            const timePart = values.departure.format('HH:mm');
            formattedDeparture = `${datePart}\n${timePart}`;
        }

        // Create the updated booking object
        const updatedBooking: TBooking = {
            ...bookingToEdit!, // Use the original booking as base
            ...values,
            departure: formattedDeparture,
            bookingID: bookingToEdit!.bookingID, // Ensure bookingID is preserved
            bookingStatus: values.bookingStatus || 'PENDING',
            paymentStatus: values.paymentStatus || 'PENDING',
        };

        onUpdate(updatedBooking); // Call the parent's update function
        handleCancel(); // Close the modal
    };

    const handleOk = async () => {
        try {
            await form.validateFields();
            form.submit(); // This will trigger handleFormFinish
        } catch (errorInfo) {
            console.log('Validation Failed:', errorInfo);
        }
    };

    return (
        <Modal
            className='w-4xl'
            centered
            title={`Edit Booking - ${bookingToEdit?.bookingID || ''}`}
            open={isModalOpen}
            okText='Update Booking'
            onCancel={handleCancel}
            onOk={handleOk}
            width={{
                xs: '90%', sm: '80%', md: '70%', lg: '60%', xl: '50%', xxl: '40%',
            }}
        >
            <EditBookingForm
                form={form}
                onFinish={handleFormFinish}
                handleCancel={handleCancel}
            />
        </Modal>
    );
}

export default EditBusBookingModel