/* eslint-disable @typescript-eslint/no-explicit-any */
import { Form, Modal } from "antd";
import ReuseButton from "../../Button/ReuseButton";
import ReusableForm from "../../Form/ReuseForm";
import ReuseInput from "../../Form/ReuseInput";
import tryCatchWrapper from "../../../utils/tryCatchWrapper";
import { useState } from "react";
import SearchableMapComponent, { Location } from "../../SearchableMapComponent";
import { useAddNewLocationMutation } from "../../../redux/features/location/locationApi";

interface AddLocationModalProps {
  isAddModalVisible: boolean;
  handleCancel: () => void;
}

const AddLocationModal: React.FC<AddLocationModalProps> = ({
  isAddModalVisible,
  handleCancel,
}) => {
  const [form] = Form.useForm();

  const [addLocation] = useAddNewLocationMutation();

  const [currentLocation, setCurrentLocation] = useState<Location>({
    lat: null, // Los Angeles, CA
    lng: null,
    address: null,
  });

  const handleSumbit = async (values: any) => {
    const payload = {
      name: values.name,
      address: currentLocation.address,
      latitude: currentLocation.lat,
      longitude: currentLocation.lng,
    };

    const res = await tryCatchWrapper(
      addLocation,
      { body: payload },
      "Adding Location..."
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
            placeholder="Enter Location Name"
            name="name"
            label="Location Name"
            rules={[
              {
                required: true,
                message: "Please Enter Location Name",
              },
            ]}
          />
          <SearchableMapComponent
            location={currentLocation}
            setLocation={setCurrentLocation}
          />
          <ReuseButton
            htmlType="submit"
            variant="secondary"
            className="!px-6 !py-5 "
          >
            Add Location
          </ReuseButton>
        </ReusableForm>
      </div>
    </Modal>
  );
};

export default AddLocationModal;
