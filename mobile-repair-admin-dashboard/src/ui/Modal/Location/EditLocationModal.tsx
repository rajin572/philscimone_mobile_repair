/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { Form, Modal } from "antd";
import ReuseButton from "../../Button/ReuseButton";
import ReusableForm from "../../Form/ReuseForm";
import ReuseInput from "../../Form/ReuseInput";
// Assuming you have a separate update mutation hook
import tryCatchWrapper from "../../../utils/tryCatchWrapper";
import SearchableMapComponent, { Location } from "../../SearchableMapComponent";
import { useUpdateLocationMutation } from "../../../redux/features/location/locationApi";

// --- TYPES ---

// Define the shape of the record coming from the API (MongoDB structure)
interface RecordLocation {
  type: "Point";
  coordinates: [number, number]; // [lng, lat] order
}

interface LocationRecord {
  _id: string;
  name: string;
  address: string;
  location: RecordLocation;
  // ... other fields
}

interface EditLocationModalProps {
  isEditModalVisible: boolean;
  handleCancel: () => void;
  currentRecord: LocationRecord | null; // The record being edited
}

const EditLocationModal: React.FC<EditLocationModalProps> = ({
  isEditModalVisible,
  handleCancel,
  currentRecord,
}) => {
  const [form] = Form.useForm();
  const [updateLocation] = useUpdateLocationMutation(); // Placeholder for actual update mutation

  // State for the map component
  const [currentLocation, setCurrentLocation] = useState<Location>({
    lat: null,
    lng: null,
    address: null,
  });

  // --- EFFECT FOR INITIALIZING FORM AND MAP STATE ---
  useEffect(() => {
    if (currentRecord && isEditModalVisible) {
      const [lng, lat] = currentRecord.location.coordinates;

      // 1. Initialize the Form Field
      form.setFieldsValue({
        name: currentRecord.name,
        // The address field will be updated by the SearchableMapComponent internally
      });

      // 2. Initialize Map State
      // NOTE: Google Maps uses [lat, lng], but GeoJSON (MongoDB) uses [lng, lat].
      // We must reverse the coordinates for the map component.
      setCurrentLocation({
        lat: lat,
        lng: lng,
        address: currentRecord.address,
      });
    }
  }, [currentRecord, isEditModalVisible, form]);

  const handleSumbit = async (values: any) => {
    if (!currentRecord) return;

    // Check if map has selected coordinates
    if (
      !currentLocation.lat ||
      !currentLocation.lng ||
      !currentLocation.address
    ) {
      alert("Please select a valid location on the map.");
      return;
    }

    const updateData = {
      params: currentRecord._id,
      body: {
        name: values.name,
        address: currentLocation.address,
        latitude: currentLocation.lat,
        longitude: currentLocation.lng,
      },
    };

    const res = await tryCatchWrapper(
      updateLocation,
      updateData,
      "Updating Location..."
    );

    if (res?.statusCode === 200) {
      form.resetFields();
      handleCancel();
    }
  };

  // Render nothing if no record is passed
  if (!currentRecord) return null;

  return (
    <Modal
      title={`Edit Location: ${currentRecord.name}`}
      open={isEditModalVisible}
      onCancel={handleCancel}
      cancelText="Cancel"
      footer={false}
      width={600}
    >
      <div className="!mt-5">
        <ReusableForm
          form={form}
          handleFinish={handleSumbit}
          defaultValues={{ name: currentRecord.name }}
        >
          {/* Location Name Input */}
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

          {/* Map Component */}
          <SearchableMapComponent
            location={currentLocation}
            setLocation={setCurrentLocation}
          />

          {/* Submit Button */}
          <ReuseButton
            htmlType="submit"
            variant="secondary"
            className="!px-6 !py-5 "
          >
            Save Changes
          </ReuseButton>
        </ReusableForm>
      </div>
    </Modal>
  );
};

export default EditLocationModal;
