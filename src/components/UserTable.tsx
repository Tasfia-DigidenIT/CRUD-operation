import { Button, Space, Table, type TableColumnsType } from 'antd';
import type { User } from '../type/user.type';
import type { TableProps } from '../type/prop.type';


export const UserTable = ({ users, onEdit, onDelete }: TableProps) => {


    const columns: TableColumnsType<User> = [
        { title: 'Name', dataIndex: 'name' },
        { title: 'Email', dataIndex: 'email' },
        {
            title: 'Action',
            key: 'áction',
            render: (_, record) => (
                <Space>
                    <Button color="cyan" variant="filled" onClick={() => onEdit(record)}>Edit</Button>
                    <Button color="danger" variant="filled" onClick={() => onDelete(record.id)}>Delete</Button>
                </Space>
            )
        }
    ];

    return <Table columns={columns} dataSource={users} rowKey='id' />;
};
