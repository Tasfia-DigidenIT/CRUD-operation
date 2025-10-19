
import { Form, Modal } from 'antd';
import AddBookingForm from '../forms/AddBookingForm';
import type { AddModalProps } from '../../types/prop.type';
import type { TBooking } from '../../types/booking.type';
import { useState } from 'react';

const AddBusBookingModel = ({ setNewBookingData, handleCancel, isModalOpen }: AddModalProps) => {
    const [form] = Form.useForm();
    const [bookingId, setBookingID] = useState(9);


    const onFinish = (values: TBooking) => {
        const newBookingId = `BK${String(bookingId).padStart(3, '0')}`;

        let formattedDeparture: string = ''; 
        if (values.departure) {
            if (typeof values.departure !== 'string' && 'format' in values.departure) {
                const datePart = values.departure.format('MMM DD, YYYY');
                const timePart = values.departure.format('HH:mm');
                formattedDeparture = `${datePart}\n${timePart}`;
            }
        }

        const newBooking: TBooking = { ...values, bookingID: newBookingId, departure: formattedDeparture };
        setBookingID(prevCount => prevCount + 1);

        setNewBookingData(prev => [...prev, newBooking])

        console.log(bookingId)
        console.log('Received new booking:', newBooking);

        handleCancel();
    };


    const handleOk = async () => {
        try {
            await form.validateFields();
            form.submit();
        } catch (errorInfo) {
            console.log('Validation Failed:', errorInfo);
        }
    };

    return (
        <Modal
            className='w-4xl'
            centered
            title="Add New Booking"
            open={isModalOpen}
            okText='Create Booking'
            onCancel={handleCancel}
            onOk={handleOk}
            width={{
                xs: '90%',
                sm: '80%',
                md: '70%',
                lg: '60%',
                xl: '50%',
                xxl: '40%',
            }}

        >
            <AddBookingForm
                form={form}
                onFinish={onFinish}
                handleCancel={handleCancel}
            />
        </Modal>
    );
};

export default AddBusBookingModel;

