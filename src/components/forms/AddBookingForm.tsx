// AddBookingForm.tsx

import { Form, Input, Select, DatePicker, Flex } from 'antd';
import type { TBookingForm } from '../../types/prop.type'; 


const { Option } = Select;
const { TextArea } = Input;

const AddBookingForm = ({ onFinish, form }: TBookingForm) => {

    return (
        <Form
            form={form}
            layout="vertical"
            name="add_booking_form"
            onFinish={onFinish}

        >
            <Flex gap="16px" wrap="wrap">
                <Form.Item
                    label="Passenger Name"
                    name="passengerName"
                    rules={[{ required: true, message: 'Please input the passenger name!' }]}
                    className="flex-1 min-w-[calc(50%-8px)]"
                >
                    <Input placeholder="Enter Full Name" />
                </Form.Item>
                <Form.Item
                    label="Contact Number"
                    name="contact"
                    rules={[{ required: true, message: 'Please input your contact number!' }]}
                    className="flex-1 min-w-[calc(50%-8px)]"
                >
                    <Input placeholder="+1-555-0123" />
                </Form.Item>
            </Flex>

            <Flex gap="16px" wrap="wrap">
                <Form.Item
                    label="Origin City"
                    name="originCity"
                    rules={[{ required: true, message: 'Please input the origin city!' }]}
                    className="flex-1 min-w-[calc(50%-8px)]"
                >
                    <Input placeholder="e.g., New York" />
                </Form.Item>
                <Form.Item
                    label="Destination City"
                    name="destinationCity"
                    rules={[{ required: true, message: 'Please input the destination city!' }]}
                    className="flex-1 min-w-[calc(50%-8px)]"
                >
                    <Input placeholder="e.g., Boston" />
                </Form.Item>
            </Flex>

            <Flex gap="16px" wrap="wrap">
                <Form.Item
                    label="Departure Date & Time"
                    name="departure" 
                    className="flex-1 min-w-[calc(50%-8px)]"
                    rules={[{ required: true, message: 'Please select the departure date and time!' }]}
                >
                    <DatePicker
                        style={{ width: '100%' }}
                        showTime={{ format: 'HH:mm' }} 
                        format="MMM-DD-YYYY HH:mm" 
                    />
                </Form.Item>
                <Form.Item
                    label="Seat Number"
                    name="seatNumber"
                    rules={[{ required: true, message: 'Please input the seat number!' }]}
                    className="flex-1 min-w-[calc(50%-8px)]"
                >
                    <Input placeholder="e.g., A12" />
                </Form.Item>
            </Flex>

            <Flex gap="16px" wrap="wrap">
                <Form.Item
                    label="Bus Number"
                    name="busNumber"
                    rules={[{ required: true, message: 'Please input the bus number!' }]}
                    className="flex-1 min-w-[calc(50%-8px)]"
                >
                    <Input placeholder="e.g., BUS-4521" />
                </Form.Item>
                <Form.Item
                    label="Driver Name"
                    name="driverName"
                    className="flex-1 min-w-[calc(50%-8px)]"
                    rules={[{ required: true, message: 'Please input the driver name!' }]}
                >
                    <Input placeholder="e.g., Mike Johnson" />
                </Form.Item>
            </Flex>


            <Flex gap="16px" wrap="wrap">
                <Form.Item
                    label="Booking Status"
                    name="bookingStatus"
                    initialValue='Pending'
                    className="flex-1 min-w-[calc(50%-8px)]"
                >
                    <Select placeholder="Select a status">
                        <Option value="CONFIRMED">Confirmed</Option>
                        <Option value="PENDING">Pending</Option>
                        <Option value="CANCELLED">Cancelled</Option>
                    </Select>
                </Form.Item>
                <Form.Item
                    label="Payment Status"
                    name="paymentStatus"
                    initialValue='Pending'
                    className="flex-1 min-w-[calc(50%-8px)]"
                >
                    <Select placeholder="Select payment status">
                        <Option value="PAID">Paid</Option>
                        <Option value="PENDING">Pending</Option>
                        <Option value="REFUNDED">Refunded</Option>
                    </Select>
                </Form.Item>
            </Flex>

            <Form.Item
                label="Special Requests"
                name="specialRequests"
            >
                <TextArea rows={3} placeholder="Enter any special requests or notes (optional)" />
            </Form.Item>

        </Form>
    );
};

export default AddBookingForm;
