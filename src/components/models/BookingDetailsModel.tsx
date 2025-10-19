import { CarOutlined, ContactsOutlined, EnvironmentOutlined, IdcardOutlined, SolutionOutlined, UserOutlined } from "@ant-design/icons";
import { Descriptions, Modal, Space, Tag, Typography } from "antd";
import type { BookingDetailsModalProps } from "../../types/prop.type";
import type { TBookingStatus, TPaymentStatus } from "../../types/booking.type";

const { Text } = Typography;

const BookingDetailsModel = ({ isModalOpen, handleCancel, bookingDetails }: BookingDetailsModalProps) => {
    if (!bookingDetails) {
        return null; // Don't render modal if no booking details
    }

    const getStatusTagColor = (status: TBookingStatus | TPaymentStatus) => {
        switch (status) {
            case 'CONFIRMED':
            case 'PAID':
                return 'green';
            case 'PENDING':
                return 'orange';
            case 'CANCELLED':
            case 'REFUNDED':
                return 'red';
            default:
                return 'default';
        }
    };

    // const [datePart, timePart] = bookingDetails.departure.split('\n');


    return (
        <Modal
            title={`Booking Details - ${bookingDetails.bookingID}`}
            open={isModalOpen}
            onCancel={handleCancel}
            footer={null} // No footer buttons for details modal
            centered
            width={700}
        >
            <div className="p-4">
                <Descriptions bordered column={{ xs: 1, sm: 1, md: 2, lg: 2 }}>
                    <Descriptions.Item label="Passenger Information" span={1}>
                        <Space direction="vertical" size={2}>
                            <Text><UserOutlined className="mr-2" />Name: {bookingDetails.passengerName}</Text>
                            <Text><ContactsOutlined className="mr-2" />Contact: {bookingDetails.contact}</Text>
                            <Text><IdcardOutlined className="mr-2" />Seat Number: {bookingDetails.seatNumber}</Text>
                        </Space>
                    </Descriptions.Item>

                    <Descriptions.Item label="Trip Information" span={1}>
                        <Space direction="vertical" size={2}>
                            <Text><EnvironmentOutlined className="mr-2" />Route: {bookingDetails.originCity} → {bookingDetails.destinationCity}</Text>
                            {/* <Text><CalendarOutlined className="mr-2" />Departure: {datePart} {timePart}</Text> */}
                            <Text><CarOutlined className="mr-2" />Bus: {bookingDetails.busNumber}</Text>
                        </Space>
                    </Descriptions.Item>

                    <Descriptions.Item label="Payment Status" span={1}>
                        <Tag color={getStatusTagColor(bookingDetails.paymentStatus)}>
                            {bookingDetails.paymentStatus}
                        </Tag>
                    </Descriptions.Item>

                    <Descriptions.Item label="Driver Information" span={1}>
                        <Text><SolutionOutlined className="mr-2" />Driver: {bookingDetails.driverName}</Text>
                    </Descriptions.Item>

                    {bookingDetails.specialRequests && (
                        <Descriptions.Item label="Special Requests" span={2}>
                            <Text>{bookingDetails.specialRequests}</Text>
                        </Descriptions.Item>
                    )}

                    <Descriptions.Item label="Update Booking" span={2}>
                        <Space direction="vertical" className="w-full">
                            <div>
                                <Text strong>Booking Status: </Text>
                                <Tag color={getStatusTagColor(bookingDetails.bookingStatus)}>
                                    {bookingDetails.bookingStatus}
                                </Tag>
                            </div>
                            <div>
                                <Text strong>Payment Status: </Text>
                                <Tag color={getStatusTagColor(bookingDetails.paymentStatus)}>
                                    {bookingDetails.paymentStatus}
                                </Tag>
                            </div>
                        </Space>
                    </Descriptions.Item>
                </Descriptions>
            </div>
        </Modal>
    );
}

export default BookingDetailsModel