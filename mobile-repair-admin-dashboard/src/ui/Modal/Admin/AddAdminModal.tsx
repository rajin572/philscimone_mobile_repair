/* eslint-disable @typescript-eslint/no-explicit-any */
import { Form, FormInstance, Modal } from "antd";
import ReuseButton from "../../Button/ReuseButton";
import ReusableForm from "../../Form/ReuseForm";
import ReuseInput from "../../Form/ReuseInput";
import { useCreateAdminMutation } from "../../../redux/features/profile/profileApi";
import tryCatchWrapper from "../../../utils/tryCatchWrapper";
import { RiLockPasswordFill } from "react-icons/ri";

interface AddAdminModalProps {
  isAddModalVisible: boolean;
  handleCancel: () => void;
}

const inputStructure = [
  {
    name: "password",
    type: "password",
    inputType: "password",
    label: "Password",
    rows: 4,
    placeholder: "Enter your password",
    labelClassName: "!font-medium",
    inputClassName: "!py-2",
    rules: [{ required: true, message: "Password is required" }],
  },
  {
    name: "confirmPassword",
    type: "password",
    inputType: "password",
    label: "Confirm Password",
    placeholder: "Confirm your password",
    prefix: <RiLockPasswordFill className="mr-1" />,
    labelClassName: "!font-semibold",
    rules: [
      { required: true, message: "Confirm Password is required" },
      ({
        getFieldValue,
      }: {
        getFieldValue: FormInstance["getFieldValue"];
      }) => ({
        validator(_: unknown, value: string) {
          if (!value || getFieldValue("password") === value) {
            return Promise.resolve();
          }
          return Promise.reject(new Error("Password does not match!"));
        },
      }),
    ],
  },
];

const AddAdminModal: React.FC<AddAdminModalProps> = ({
  isAddModalVisible,
  handleCancel,
}) => {
  const [form] = Form.useForm();

  const [addAdmin] = useCreateAdminMutation();

  const handleSumbit = async (values: any) => {
    const res = await tryCatchWrapper(
      addAdmin,
      {
        body: {
          name: values?.name,
          email: values?.email,
          phone: values?.phone,
          password: values?.password
        }
      },
      "Adding Admin..."
    );

    if (res?.statusCode === 200) {
      form.resetFields();
      handleCancel();
    }
  };
  return (
    <Modal
      // title="Confirm Delete"
      open={isAddModalVisible}
      onCancel={handleCancel}
      cancelText="Cancel"
      footer={false}
    >
      <div className="!mt-5">
        <ReusableForm form={form} handleFinish={handleSumbit}>
          {/* <ReuseUpload
            name="image"
            label="Icon"
            rules={[
              {
                required: true,
                message: "Please Upload Icon",
              },
            ]}
          /> */}

          <ReuseInput
            type="text"
            placeholder="Enter Full Name"
            name="name"
            label="Full Name"
            rules={[
              {
                required: true,
                message: "Please Enter Full Name",
              },
            ]}
          />
          <ReuseInput
            type="text"
            placeholder="Enter Email"
            name="email"
            label="Email"
            rules={[
              {
                required: true,
                message: "Please Enter Email",
              },
            ]}
          />
          <ReuseInput
            type="number"
            inputType="number"
            placeholder="Enter Phone"
            name="phone"
            label="Phone"
            rules={[
              {
                required: true,
                message: "Please Enter Phone",
              },
            ]}
          />
          {inputStructure.map((input, index) => (
            <ReuseInput
              key={index}
              name={input.name}
              Typolevel={4}
              inputType={input.inputType}
              type={input.type}
              label={input.label}
              rows={input?.rows}
              placeholder={input.placeholder}
              labelClassName={input.labelClassName}
              inputClassName={input.inputClassName}
              rules={input.rules}
            />
          ))}
          <ReuseButton
            htmlType="submit"
            variant="secondary"
            className="!px-6 !py-5 "
          >
            Add Admin
          </ReuseButton>
        </ReusableForm>
      </div>
    </Modal>
  );
};

export default AddAdminModal;
