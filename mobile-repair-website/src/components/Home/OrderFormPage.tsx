"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { Checkbox, Form, Typography } from "antd";
import ReuseInput from "../ui/Form/ReuseInput";
import ReusableForm from "../ui/Form/ReuseForm";
import ReuseSelect from "../ui/Form/ReuseSelect";
import {
  BrandName,
  modelsByProductLine,
  productLinesByBrand,
  variantsByModel,
} from "@/utils/mobilePhoneSelectOptions";
import ReuseDatePicker from "../ui/Form/ReuseDatePicker";
import ReuseTimePicker from "../ui/Form/ReuseTimePicker";
import Accordion from "../ui/Accordion";
import FAQGenerate from "./FAQGenerate";
import { FaFileAlt } from "react-icons/fa";
import LocationInput from "../ui/LocationInput";
import ReuseButton from "../ui/Button/ReuseButton";
import { ISettings } from "@/types";
import { toast } from "sonner";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { serviceOrder } from "@/services/Order/OrderApi";
import dayjs from "dayjs";

const contactInputStructure = [
  {
    name: "clientName",
    type: "text",
    inputType: "normal",
    label: "Name",
    placeholder: "Enter your Name",
    labelClassName: "!font-medium",
    inputClassName: "!py-2",
    rules: [{ required: true, message: "Name is required" }],
  },
  {
    name: "email",
    type: "email",
    inputType: "normal",
    label: "Email",
    placeholder: "Enter your email",
    labelClassName: "!font-medium",
    inputClassName: "!py-2",
    rules: [{ required: true, message: "Email is required" }],
  },
  {
    name: "phoneNumber",
    type: "text",
    inputType: "normal",
    label: "Phone Number",
    placeholder: "Enter your Phone Number",
    labelClassName: "!font-medium",
    inputClassName: "!py-2",
    rules: [{ required: true, message: "Phone Number is required" }, { min: 10, max: 10, message: "Phone number must be 10 digits" }],
  },
];

const OrderFormPage = ({ settings }: { settings: ISettings[] }) => {
  const [form] = Form.useForm();
  const isAllAgreement = Form.useWatch("isAllAgreement", form);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [isAccordionOpen, setIsAccordionOpen] = useState<boolean>(false);

  const [location, setLocation] = useState<{
    address: string;
    lat: number | null;
    lng: number | null;
  }>({ address: "", lat: null, lng: null });

  const brand = Form.useWatch("brand", form) as BrandName;
  const productLine = Form.useWatch(
    "productline",
    form
  ) as keyof typeof modelsByProductLine;
  const model = Form.useWatch("model", form) as keyof typeof variantsByModel;

  const filteredProductLines = brand ? productLinesByBrand[brand] || [] : [];

  // Filter models based on selected product line
  const filteredModels = productLine
    ? modelsByProductLine[productLine] || []
    : [];

  // Filter variants based on selected model
  const filteredVariants = model ? variantsByModel[model] || [] : [];

  const handleFinish = async (values: any) => {
    if (!isAllAgreement) return toast.error("Please agree to terms");
    if (!location.lat || !location.lng)
      return toast.error("Please select location");

    const data = {
      ...values,
      serviceAddress: location.address,
      location: {
        latitude: location.lat, // ← FIXED
        longitude: location.lng, // ← FIXED
      },
      // Always midnight UTC, no matter what time user picked
      preferedDate: dayjs(values.preferedDate).startOf("day").toISOString(),
      // 12-hour format with AM/PM
      preferedTime: dayjs(values.preferedTime).format("hh:mm A"),
      isAllAgreement: true,
    };
    console.log(data);

    const res = await tryCatchWrapper(
      serviceOrder,
      { body: data },
      "Wait a moment...",
      "Order placed successfully!",
      "Something went wrong! Please try again."
    );

    console.log(res);

    if (res?.success) {
      form.resetFields();
      setLocation({
        address: "",
        lat: null,
        lng: null,
      });
    }
  };
  return (
    <div className="mt-10 w-full">
      <ReusableForm
        form={form}
        handleFinish={handleFinish}
        onValuesChange={(changedValues) => {
          if (changedValues.preferedDate) {
            setSelectedDate(changedValues.preferedDate);
            form.setFieldsValue({ time: null }); // Reset time when date changes
          }
        }}
      >
        {/* //** Customer Information */}
        <div className="w-full gap-5">
          <div className="flex items-center gap-2 text-base sm:text-lg lg:text-xl text-base-color mb-10 font-bold">
            <p className="px-4 py-1.5 rounded-full bg-secondary-color font-bold">
              1
            </p>
            <p>Customer Information</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 w-full gap-5">
            {contactInputStructure.map((input, index) => (
              <ReuseInput
                key={index}
                name={input.name}
                Typolevel={5}
                type={input.type}
                label={input.label}
                placeholder={input.placeholder}
                labelClassName={input.labelClassName}
                inputClassName={input.inputClassName}
                rules={input.rules}
              />
            ))}
            <div>
              <Typography.Title
                level={5}
                className="!text-base-color !font-normal"
              >
                Service Address
              </Typography.Title>
              <LocationInput setLocation={setLocation} location={location} />
            </div>
          </div>
        </div>
        {/* //** Device Information */}
        <div className="w-full gap-5 mt-10">
          <div className="flex items-center gap-2 text-base sm:text-lg lg:text-xl text-base-color mb-10 font-bold">
            <p className="px-4 py-1.5 rounded-full bg-secondary-color font-bold">
              2
            </p>
            <p>Device Information</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 w-full gap-5">
            {/* Brand Select */}
            <ReuseSelect
              label="Brand"
              placeholder="Select"
              name="brand"
              options={[
                { value: "Apple", label: "Apple" },
                { value: "Samsung", label: "Samsung" },
                { value: "Google", label: "Google" },
                { value: "OnePlus", label: "OnePlus" },
                { value: "Huawei", label: "Huawei" },
                { value: "Xiaomi", label: "Xiaomi" },
              ]}
              rules={[{ required: true, message: "Brand is required" }]}
              onChange={() => {
                form.setFieldsValue({
                  productLine: undefined,
                  model: undefined,
                  variant: undefined,
                });
              }}
            />

            {/* Product Line Select */}
            <ReuseSelect
              label="Product Line"
              placeholder="Select"
              name="productline"
              options={filteredProductLines}
              rules={[{ required: true, message: "Product line is required" }]}
              onChange={() => {
                form.setFieldsValue({
                  model: undefined,
                  variant: undefined,
                });
              }}
            />

            {/* Model Select */}
            <ReuseSelect
              label="Model"
              placeholder="Select"
              name="model"
              options={filteredModels}
              rules={[{ required: true, message: "Model is required" }]}
              onChange={() => {
                form.setFieldsValue({
                  variant: undefined,
                });
              }}
            />

            {/* Variant Select */}
            <ReuseSelect
              label="Variant"
              placeholder="Select"
              name="variant" // Fixed: was "repairType"
              options={filteredVariants}
              rules={[{ required: true, message: "Variant is required" }]}
            />
          </div>
        </div>
        {/* //** Issue Details */}
        <div className="w-full gap-5 mt-10">
          <div className="flex items-center gap-2 text-base sm:text-lg lg:text-xl text-base-color mb-10 font-bold">
            <p className="px-4 py-1.5 rounded-full bg-secondary-color font-bold">
              3
            </p>
            <p>Issue Details</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-1 w-full gap-5">
            {/*  Select Repair Type */}
            <ReuseSelect
              label="What needs to be repaired?"
              placeholder="Select"
              name="issueType"
              options={[
                { value: "Screen Repair", label: "Screen Repair" },
                { value: "Battery Replacement", label: "Battery Replacement" },
                { value: "Charging Port", label: "Charging Port" },
                { value: "Water Damage", label: "Water Damage" },
                { value: "Software Issue", label: "Software Issue" },
                { value: "Camera Repair", label: "Camera Repair" },
                { value: "Speaker/Audio", label: "Speaker/Audio" },
                { value: "Button Repair", label: "Button Repair" },
                { value: "Back Glass", label: "Back Glass" },
                { value: "Other", label: "Other" },
              ]}
              rules={[{ required: true, message: "Repair type is required" }]}
            />
            <ReuseInput
              inputType="textarea"
              label="Description"
              name="issueDescription"
              type="textarea"
              placeholder="Enter a description"
              rules={[{ required: true, message: "Description is required" }]}
            />
          </div>
        </div>

        {/* //** Preferred Schedule */}
        <div className="w-full gap-5 mt-10">
          <div className="flex items-center gap-2 text-base sm:text-lg lg:text-xl text-base-color mb-10 font-bold">
            <p className="px-4 py-1.5 rounded-full bg-secondary-color font-bold">
              4
            </p>
            <p>Preferred Schedule</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 w-full gap-5">
            <ReuseDatePicker
              name="preferedDate"
              label="Event Date"
              labelClassName="!font-semibold"
              rules={[{ required: true, message: "Date is required" }]}
              placeholder="Select Date"
              format="MM-DD-YYYY"
            />

            <ReuseTimePicker
              name="preferedTime"
              date={selectedDate as any}
              label="Event Time"
              labelClassName="!font-semibold"
              rules={[{ required: true, message: "Time is required" }]}
              placeholder="Select Time"
              disabled={!selectedDate}
            />
          </div>
        </div>
        {/* //** Service Agreement & Warranty */}
        <div className="w-full gap-5 mt-10">
          <div className="flex items-center gap-2 text-base sm:text-lg lg:text-xl text-base-color mb-10 font-bold">
            <p className="px-4 py-1.5 rounded-full bg-secondary-color font-bold">
              5
            </p>
            <p>Service Agreement & Warranty</p>
          </div>
          <Accordion
            title={
              <div className="flex items-center gap-2">
                <FaFileAlt className="text-2xl text-base-color" />
                <p className="font-bold">MRP repair waiver</p>
              </div>
            }
            content={<FAQGenerate settings={settings} />}
            isOpen={isAccordionOpen}
            isParentOpen={true}
            className="mb-5 bg-transparent duration-500 rounded-xl shadow-none"
            headerStyle="bg-secondary-color border border-[#69727D] rounded-xl"
            contentStyle="!bg-transparent"
            iconStyle="text-base-color "
            onToggle={() => setIsAccordionOpen((prevIndex) => !prevIndex)}
          />
          <Form.Item
            name="isAllAgreement"
            valuePropName="checked"
            rules={[
              {
                required: true,
                message: "Please agree to the service agreement",
              },
            ]}
          >
            <Checkbox className="text-base-color">
              I have read and understand the Service Level Agreement and
              Warranty terms above. I agree to these terms and authorize
              MobilePhoneRepair to perform the requested repair service.
            </Checkbox>
          </Form.Item>
        </div>

        <ReuseButton htmlType="submit" variant="secondary" className="mt-10">
          Submit Repair Request{" "}
        </ReuseButton>
      </ReusableForm>
    </div>
  );
};

export default OrderFormPage;
