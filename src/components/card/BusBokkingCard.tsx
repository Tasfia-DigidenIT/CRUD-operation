import { PlusOutlined } from "@ant-design/icons";
import { Button, Card, Flex, Input, Select, Typography } from "antd"
import { useState } from "react";
import AddBusBookingModel from "../models/AddBusBookingModel";
import type { TBookingCardProps } from "../../types/prop.type";


const BusBokkingCard = ({ setNewBookingData, totalBooking }: TBookingCardProps) => {
    const { Search } = Input;
    const { Text } = Typography;
    const [isModalOpen, setIsModalOpen] = useState(false);

    const showModal = () => {
        setIsModalOpen(true);
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };

    return (
        <div>
            <Card>
                <Flex>
                    <Flex className="w-[50%]" gap='16px'>
                        <Search className="!w-[45%]" placeholder="Search by passenger name, booking ID or route"></Search>
                        <Select className="!w-[30%] text-left" defaultValue='All Status'
                            options={[
                                { value: 'all', label: 'All Status' },
                                { value: 'confirmed', label: 'CONFIRMED' },
                                { value: 'pending', label: 'PENDING' },
                                { value: 'cancelled', label: 'CANCELLED' },
                            ]}></Select>
                    </Flex>
                    <Flex className="w-[50%]" gap='16px' justify="right" align="center">
                        <Text >Total: {totalBooking} bookings</Text>
                        <Button type="primary" onClick={showModal} icon={<PlusOutlined />}>
                            Add Booking
                        </Button>
                    </Flex>
                </Flex>
            </Card>
            <AddBusBookingModel setNewBookingData={setNewBookingData} isModalOpen={isModalOpen} handleCancel={handleCancel} />
        </div >
    )
}

export default BusBokkingCard