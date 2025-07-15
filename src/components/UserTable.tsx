import { Space, Table, type TableColumnsType } from 'antd';
import type { User } from '../type/user.type';
import type { TableProps } from '../type/prop.type';


export const UserTable = ({ users }: TableProps) => {
    const columns: TableColumnsType<User> = [
        { title: 'Name', dataIndex: 'name' },
        { title: 'Email', dataIndex: 'email' },
        {
            title: 'Action',
            key: 'áction',
            render: (_, data) => (
                <Space>
                    <button >Edit</button>
                    <button>Delete</button>
                </Space>
            )
        }
    ];

    return <Table columns={columns} dataSource={users} rowKey='id' />;
};
