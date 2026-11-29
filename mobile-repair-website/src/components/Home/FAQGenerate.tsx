"use client";
import React, { useState } from "react";
import Accordion from "../ui/Accordion";
import { ISettings } from "@/types";

const FAQGenerate = ({ settings }: { settings: ISettings[] }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const accordionsData = [
    { title: "Repair liability", content: "" },
    { title: "Warranty coverage", content: "" },
    { title: "Customer responsibilities", content: "" },
    { title: "Pricing", content: "" },
  ];

  // Map titles to keys
  const titleToKeyMap: Record<string, string> = {
    "Repair liability": "repairLiability",
    "Warranty coverage": "warrentyCoverage",
    "Customer responsibilities": "customerResponsibilities",
    Pricing: "pricing",
    importantNotice: "Important Notice",
  };

  // Update content dynamically
  const updatedAccordionsData = accordionsData.map((acc) => ({
    title: acc.title,
    content:
      settings?.find((item) => item.key === titleToKeyMap[acc.title])
        ?.content || acc.content, // fallback if not found
  }));

  return (
    <div>
      {updatedAccordionsData.map((item, index) => (
        <Accordion
          key={index}
          className="mb-5 bg-base-color text-black duration-500 rounded"
          showContentHr={true}
          headerStyle="text-black rounded"
          contentStyle="text-black bg-base-color rounded"
          iconStyle="text-black"
          title={item?.title}
          content={item?.content}
          isOpen={activeIndex === index}
          onToggle={() =>
            setActiveIndex((prevIndex) => (prevIndex === index ? null : index))
          }
        />
      ))}
      <Accordion
        className="mb-5 bg-[#FFC568] text-black duration-500 rounded"
        headerStyle="text-black rounded "
        contentStyle="text-black bg-[#FFC568] rounded"
        iconStyle="text-black"
        title={"Important Notice"}
        content={
          settings?.find((item) => item.key === "importantNotice")?.content ||
          ""
        }
        isOpen={activeIndex === accordionsData.length + 1}
        onToggle={() =>
          setActiveIndex((prevIndex) =>
            prevIndex === accordionsData.length + 1
              ? null
              : accordionsData.length + 1
          )
        }
      />
    </div>
  );
};

export default FAQGenerate;
