import { Button, Popconfirm, Space, Table, Tag, type TableColumnsType } from 'antd'
import type { TBooking, TBookingStatus, TPaymentStatus, } from '../types/booking.type' // Make sure TBookingData is imported

import { CalendarOutlined, DeleteOutlined, EditOutlined, EnvironmentOutlined, EyeOutlined, UserOutlined } from '@ant-design/icons';
import type { TBookingTable } from '../types/prop.type';
import BookingDetailsModel from './models/BookingDetailsModel';
import EditBusBookingModel from './models/EditBusBookingModel';
import { useState } from 'react';
//import dayjs from 'dayjs'; // Import dayjs



const BokkingTable = ({ data, newBookingData, updateBookingInTable, deleteBookingFromTable }: TBookingTable) => {

    const combinedDataSource = [...newBookingData, ...data];

    // State for Details Modal
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [selectedBookingDetails, setSelectedBookingDetails] = useState<TBooking | null>(null);

    // State for Edit Modal
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [bookingToEdit, setBookingToEdit] = useState<TBooking | null>(null);


    // Handlers for Details Modal
    const showDetailsModal = (record: TBooking) => {
        setSelectedBookingDetails(record);
        setIsDetailsModalOpen(true);
    };

    const handleDetailsModalCancel = () => {
        setIsDetailsModalOpen(false);
        setSelectedBookingDetails(null);
    };

    // Handlers for Edit Modal
    const showEditModal = (record: TBooking) => {
        setBookingToEdit(record);
        setIsEditModalOpen(true);
    };

    const handleEditModalCancel = () => {
        setIsEditModalOpen(false);
        setBookingToEdit(null);
    };

    const handleUpdateBooking = (updatedBooking: TBooking) => {
        updateBookingInTable(updatedBooking); // Call the function passed from BusBooking.tsx
    };

    // Handler for Delete
    const handleDeleteBooking = (bookingId: string) => {
        deleteBookingFromTable(bookingId); // Call the function passed from BusBooking.tsx
    };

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

    const Bookingcolumns: TableColumnsType<TBooking> = [
        { title: 'Booking ID', dataIndex: 'bookingID' },
        {
            title: 'Passenger Name', dataIndex: 'passengerName',
            render: (text) => (
                <div className='flex items-center gap-2'>
                    <UserOutlined className='text-base' />
                    <div>{text}</div>
                </div>
            )
        },
        {
            title: 'Route',
            render: (_, record) => (
                <div className='flex items-center gap-2'>
                    <EnvironmentOutlined className='text-base' />
                    <div>{`${record.originCity} → ${record.destinationCity}`}</div>
                </div >
            )
        },
        {
            title: 'Status',
            dataIndex: 'bookingStatus',
            key: 'status',
            render: (record) => (
                <Tag color={getStatusTagColor(record)} key={record}>
                    {record}
                </Tag>
            )
        },

        {
            title: 'Departure', dataIndex: 'departure',
            render: (text) => {
                console.log(text, typeof text)
                //    const date = text.$d && new Date(text.$d)

                const lines = text.split('\n');
                const formattedDate = lines[0];
                const formattedTime = lines[1];

                return (
                    <div className='flex items-center gap-2'>
                        <CalendarOutlined className='!text-gray-500 text-base' />
                        <div>
                            <div className='font-bold'>{formattedDate}</div>
                            <div className='text-gray-500 whitespace-pre-line'>{formattedTime}</div>
                        </div>
                    </div>
                );
            }
        },
        {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
                <Space>
                    {/* Eye Icon Button */}
                    <Button type="primary" size='small' onClick={() => showDetailsModal(record)}>
                        <EyeOutlined title="View Details" className='!text-white text-sm' />
                    </Button>

                    {/* Edit Icon Button */}
                    <Button size='small' onClick={() => showEditModal(record)}>
                        <EditOutlined title={`Edit ${record.bookingID}`} />
                    </Button>

                    {/* Delete Popconfirm Button */}
                    <Popconfirm
                        okText="Yes, Delete"
                        cancelText="Cancel"
                        okButtonProps={{ className: '!bg-red-600' }}
                        title="Delete Booking"
                        description="Are you sure you want to delete this booking? This action cannot be undone."
                        onConfirm={() => handleDeleteBooking(record.bookingID)} 
                    >
                        <Button danger size='small' >
                            <DeleteOutlined title="Delete Booking" />
                        </Button>
                    </Popconfirm>
                </Space>
            )
        },
    ]

    return (
        <div>
            <Table columns={Bookingcolumns} dataSource={combinedDataSource} rowKey='bookingID'></Table>

            {/* Booking Details Modal */}
            <BookingDetailsModel
                isModalOpen={isDetailsModalOpen}
                handleCancel={handleDetailsModalCancel}
                bookingDetails={selectedBookingDetails}
            />

            {/* Edit Booking Modal */}
            <EditBusBookingModel
                isModalOpen={isEditModalOpen}
                handleCancel={handleEditModalCancel}
                bookingToEdit={bookingToEdit}
                onUpdate={handleUpdateBooking}
            />
        </div>
    )
}

export default BokkingTable;