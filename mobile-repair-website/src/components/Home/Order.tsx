import React from "react";
import OrderFormPage from "./OrderFormPage";
import { fetchWithAuth } from "@/lib/fetchWraper";
import { ISettings } from "@/types";

const Order = async () => {
  const res = await fetchWithAuth(`/settings`, {
    next: {
      revalidate: 0,
    },
  });
  const data = await res.json();
  const settings: ISettings[] = data?.data;
  return (
    <div className="min-h-screen flex flex-col justify-start items-center w-full mt-16">
      <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-base-color">
        Get Started
      </h1>
      <h4 className="text-sm sm:text-base lg:text-lg xl:text-xl my-5 text-base-color">
        Provide your device details, and our experts will handle the repair from
        start to finish.
      </h4>
      <OrderFormPage settings={settings} />
    </div>
  );
};

export default Order;
