import { Button, Form, Input } from 'antd'
import type { User } from '../type/user.type';
import type { FormProps } from '../type/prop.type';



const UserForm = ({ setUser }: FormProps) => {
    const [form] = Form.useForm();

    const handleFinish = (values: User) => {
        const newUser = { ...values, id: Date.now() }
        setUser(prev => [...prev, newUser])
        console.log(newUser)
        form.resetFields();
    };

    return (
        <Form
            form={form}
            layout="inline"
            onFinish={handleFinish}
        >
            <Form.Item name="name" rules={[{ required: true, message: "Enter name" }]}>
                <Input placeholder="Name" />
            </Form.Item>
            <Form.Item name="email" rules={[{ required: true, message: "Enter email" }]}>
                <Input placeholder="Email" />
            </Form.Item>
            <Form.Item>
                <Button htmlType="submit" type="primary">
                    Add
                </Button>
            </Form.Item>
        </Form>
    );
}

export default UserForm