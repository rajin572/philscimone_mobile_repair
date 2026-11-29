/* eslint-disable @typescript-eslint/no-explicit-any */
import { Form, Modal } from "antd";
import ReuseButton from "../../Button/ReuseButton";
import ReusableForm from "../../Form/ReuseForm";
import ReuseInput from "../../Form/ReuseInput";
import { useEffect } from "react";
import tryCatchWrapper from "../../../utils/tryCatchWrapper";
import { useUpdateAdminMutation } from "../../../redux/features/profile/profileApi";

interface EditAdminModalProps {
  isEditModalVisible: boolean;
  handleCancel: () => void;
  currentRecord: any;
}

const EditAdminModal: React.FC<EditAdminModalProps> = ({
  isEditModalVisible,
  handleCancel,
  currentRecord,
}) => {
  const [updateAdmin] = useUpdateAdminMutation();
  const [form] = Form.useForm();

  useEffect(() => {
    if (currentRecord) {
      form.setFieldsValue(currentRecord);
    }
  }, [currentRecord, form]);

  const handleSumbit = async (values: any) => {
    const data = {
      name: values?.name,
      phone: values?.phone,
    };
    const res = await tryCatchWrapper(
      updateAdmin,
      { body: data, params: currentRecord?._id },
      "Adding Admin..."
    );

    if (res?.statusCode === 200) {
      form.resetFields();
      handleCancel();
    }
  };
  return (
    <Modal
      open={isEditModalVisible}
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
            placeholder="Enter Full Email"
            name="email"
            disabled
            label="Full Email"
            rules={[
              {
                required: true,
                message: "Please Enter Full Email",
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

          <ReuseButton
            htmlType="submit"
            variant="secondary"
            className="!px-6 !py-5"
          >
            Update Admin
          </ReuseButton>
        </ReusableForm>
      </div>
    </Modal>
  );
};

export default EditAdminModal;
