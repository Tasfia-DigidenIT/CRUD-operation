import { Button, Form, Input } from 'antd'
import type { User } from '../type/user.type';
import type { FormProps } from '../type/prop.type';



const UserForm = ({ setUser, userEdit, setUserEdit }: FormProps) => {
    const [form] = Form.useForm();

    // const EditUserData = JSON.parse(JSON.stringify(userEdit))
    if (userEdit) {
        form.setFieldsValue({ name: userEdit.name, email: userEdit.email });
    }

    const handleFinish = (values: User) => {
        if (userEdit) {
            form.setFieldsValue({ name: userEdit.name, email: userEdit.email });
            const updateUser = { ...userEdit, ...values }
            setUser(prev => prev.map(u => u.id === userEdit.id ? updateUser : u));
            console.log(userEdit)
            setUserEdit(null)
        }

        else {
            const newUser = { ...values, id: Date.now() }
            setUser(prev => [...prev, newUser])
            console.log(newUser)
        }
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
                <Button type="primary" htmlType="submit">
                    {userEdit ? "Update User" : "Add User"}
                </Button>
            </Form.Item>
        </Form>
    );
}

export default UserForm