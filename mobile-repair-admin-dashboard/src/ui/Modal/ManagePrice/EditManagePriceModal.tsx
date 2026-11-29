/* eslint-disable @typescript-eslint/no-explicit-any */
import { Form, Modal } from "antd";
import ReuseButton from "../../Button/ReuseButton";
import ReusableForm from "../../Form/ReuseForm";
import ReuseUpload from "../../Form/ReuseUpload";
import ReuseInput from "../../Form/ReuseInput";
import { useEffect } from "react";
import tryCatchWrapper from "../../../utils/tryCatchWrapper";
import { useUpdatePriceMutation } from "../../../redux/features/prices/pricesApi";
import { getImageUrl } from "../../../helpers/config/envConfig";

interface EditManagePriceModalProps {
  isEditModalVisible: boolean;
  handleCancel: () => void;
  currentRecord: any;
}

const EditManagePriceModal: React.FC<EditManagePriceModalProps> = ({
  isEditModalVisible,
  handleCancel,
  currentRecord,
}) => {
  const imageUrl = getImageUrl();
  const [form] = Form.useForm();
  const [updatePrice] = useUpdatePriceMutation();
  useEffect(() => {
    if (currentRecord) {
      form.setFieldsValue({
        title: currentRecord?.title,
        minPrice: currentRecord?.minPrice,
        maxPrice: currentRecord?.maxPrice,
      });
    }
  }, [currentRecord, form]);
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
      updatePrice,
      { body: formData, params: currentRecord?._id },
      "Updating Pricing..."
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
          <ReuseUpload name="image" label="Icon" />
          {currentRecord?.icon && (
            <div className="my-7 ">
              <p className="font-semibold text-lg text-base-color">
                Current Icon
              </p>
              <div className="flex items-center justify-center p-2 rounded bg-white/50 w-fit">
                <img
                  src={imageUrl + currentRecord?.icon}
                  alt="icon"
                  width={40}
                />
              </div>
            </div>
          )}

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
            className="!px-6 !py-5"
          >
            Update Price
          </ReuseButton>
        </ReusableForm>
      </div>
    </Modal>
  );
};

export default EditManagePriceModal;
