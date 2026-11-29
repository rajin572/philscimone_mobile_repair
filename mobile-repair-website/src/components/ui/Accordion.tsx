// Accordion.jsx
"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { IoChevronUpOutline, IoChevronDownOutline } from "react-icons/io5";

interface AccordionProps {
  title: string | React.ReactNode;
  content: React.ReactNode;
  className?: string;
  headerStyle?: string;
  contentStyle?: string;
  showContentHr?: boolean;
  iconStyle?: string;
  isOpen?: boolean;
  isParentOpen?: boolean;
  onToggle?: () => void;
}

const Accordion: React.FC<AccordionProps> = ({
  title,
  content,
  className,
  headerStyle,
  contentStyle,
  showContentHr = false,
  iconStyle,
  isOpen,
  isParentOpen,
  onToggle,
}) => {
  const [height, setHeight] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && contentRef.current) {
      setHeight(
        isParentOpen
          ? contentRef.current.scrollHeight + 50
          : contentRef.current.scrollHeight
      ); // Access only if not null
    } else {
      setHeight(0);
    }
  }, [isOpen, isParentOpen]);

  return (
    <div
      className={cn("mb-5 bg-[#F1F8FD] duration-500 rounded shadow", className)}
    >
      <div
        className={cn(
          "flex justify-between gap-5 items-center p-4 cursor-pointer duration-500 text-base-color",
          headerStyle
        )}
        onClick={onToggle}
      >
        <h3 className=" text-base md:text-lg lg:text-xl font-semibold">
          {title}
        </h3>
        {isOpen ? (
          <div className="p-[2px] rounded-full border-none">
            <IoChevronUpOutline
              className={cn(
                "text-secondary-color text-lg sm:text-xl lg:text-2xl duration-500",
                iconStyle
              )}
            />
          </div>
        ) : (
          <div className="p-[2px] rounded-full border-none">
            <IoChevronDownOutline
              className={cn(
                "text-secondary-color text-lg sm:text-xl lg:text-2xl duration-500",
                iconStyle
              )}
            />
          </div>
        )}
      </div>
      <div
        ref={contentRef}
        style={{
          height: `${height}px`,
          overflow: "hidden",
          transition: "height 0.5s ease",
        }}
      >
        <div
          className={cn(
            "p-4 bg-[#F1F8FD] text-[#667085] duration-500 text-sm md:text-base lg:text-lg ",
            contentStyle
          )}
        >
          {showContentHr && (
            <div className="h-[1px] bg-[#D6D6D6] mb-4 w-[90%] mx-auto rounded-full"></div>
          )}
          {typeof content === "string" ? (
            <div dangerouslySetInnerHTML={{ __html: content }} />
          ) : (
            content
          )}
        </div>
      </div>
    </div>
  );
};

export default Accordion;
