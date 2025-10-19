import { Layout } from 'antd';
import { Typography } from 'antd';
import BokkingTable from '../../components/BokkingTable';
import BusBokkingCard from '../../components/card/BusBokkingCard';
import { useEffect, useState } from 'react';
import type { TBooking } from '../../types/booking.type';

const BusBooking = () => {
    const { Content } = Layout;
    const { Title, Text } = Typography;
    const [data, setData] = useState<TBooking[]>([]);
    const [newBookingData, setNewBookingData] = useState<TBooking[]>([])

    const totalBooking = data.length + newBookingData.length;


    useEffect(() => {
        fetch('/booking.json')
            .then(response => {
                //        console.log('Received response:', response);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then((result: TBooking[]) => {
                //    console.log('Parsed JSON data:', data);
                setData(result)
            })
            .catch(error => {
                console.error("Error fetching bookings:", error);
            })
            .finally(() => {
                console.log('Data fetch process finished.');
            });
    }, []);


    // Function to update an existing booking in the table
    const updateBookingInTable = (updatedBooking: TBooking) => {
        // First, try to update in newBookingData (if it was a newly added one)
        setNewBookingData(prev =>
            prev.map(booking =>
                booking.bookingID === updatedBooking.bookingID ? updatedBooking : booking
            )
        );

        // Then, update in the fetched data (if it was an originally fetched one)
        setData(prev =>
            prev.map(booking =>
                booking.bookingID === updatedBooking.bookingID ? updatedBooking : booking
            )
        );
    };

    // Function to delete a booking from the table
    const deleteBookingFromTable = (bookingId: string) => {
        setNewBookingData(prev => prev.filter(booking => booking.bookingID !== bookingId));
        setData(prev => prev.filter(booking => booking.bookingID !== bookingId));
    };

    console.log('Fetch Data: ', data)

    return (
        <Layout>
            <Content className='!p-6'>

                <div className='text-left'>
                    <Title level={2}>Bus Booking Management</Title>
                    <Text>Manage and oversee passenger bookings efficiently</Text>
                </div>
                <div className='space-y-8 !p-6 min-h-screen'>
                    <BusBokkingCard totalBooking={totalBooking} setNewBookingData={setNewBookingData}></BusBokkingCard>
                    <BokkingTable newBookingData={newBookingData} data={data} updateBookingInTable={updateBookingInTable} deleteBookingFromTable={deleteBookingFromTable}></BokkingTable>
                </div>
            </Content>
        </Layout>
    )
}

export default BusBooking