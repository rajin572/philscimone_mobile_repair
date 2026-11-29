/* eslint-disable @typescript-eslint/no-explicit-any */
import { Form, Modal } from "antd";
import ReuseButton from "../../Button/ReuseButton";
import ReusableForm from "../../Form/ReuseForm";
import ReuseUpload from "../../Form/ReuseUpload";
import ReuseInput from "../../Form/ReuseInput";
import { useAddNewPriceMutation } from "../../../redux/features/prices/pricesApi";
import tryCatchWrapper from "../../../utils/tryCatchWrapper";

interface AddManagePriceModalProps {
  isAddModalVisible: boolean;
  handleCancel: () => void;
}

const AddManagePriceModal: React.FC<AddManagePriceModalProps> = ({
  isAddModalVisible,
  handleCancel,
}) => {
  const [form] = Form.useForm();

  const [addPricing] = useAddNewPriceMutation();

  const handleSumbit = async (values: any) => {
    const formData = new FormData();
    if (values?.image?.[0]?.originFileObj) {
      formData.append("image", values?.image?.[0]?.originFileObj);
    }
    const data = {
      title: values?.title,
      minPrice: Number(values?.minPrice),
      maxPrice: Number(values?.maxPrice),
    };
    formData.append("data", JSON.stringify(data));
    const res = await tryCatchWrapper(
      addPricing,
      { body: formData },
      "Adding Pricing..."
    );

    if (res?.statusCode === 201) {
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
          <ReuseUpload
            name="image"
            label="Icon"
            rules={[
              {
                required: true,
                message: "Please Upload Icon",
              },
            ]}
          />

          <ReuseInput
            type="text"
            placeholder="Enter Title"
            name="title"
            label="Title"
            rules={[
              {
                required: true,
                message: "Please Enter Title",
              },
            ]}
          />
          <ReuseInput
            type="number"
            inputType="number"
            placeholder="Enter Min  Price"
            name="minPrice"
            label=" Min Price"
            rules={[
              {
                required: true,
                message: "Please Enter Min  Price",
              },
            ]}
          />
          <ReuseInput
            type="number"
            inputType="number"
            placeholder="Enter Max Price"
            name="maxPrice"
            label="Max Price"
            rules={[
              {
                required: true,
                message: "Please Enter Max Price",
              },
            ]}
          />


          <ReuseButton
            htmlType="submit"
            variant="secondary"
            className="!px-6 !py-5 "
          >
            Add Price
          </ReuseButton>
        </ReusableForm>
      </div>
    </Modal>
  );
};

export default AddManagePriceModal;
