import PricingPage from "@/components/Pricing/PricingPage";
import { fetchWithAuth } from "@/lib/fetchWraper";
import { IPricing } from "@/types";
import React from "react";

const page = async () => {
  const res = await fetchWithAuth(`/managePrice`, {
    next: {
      revalidate: 0,
    },
  });
  const data = await res.json();
  console.log(data);
  const pricing: IPricing[] = data?.data;
  return (
    <div className="">
      <PricingPage pricing={pricing} />
    </div>
  );
};

export default page;
