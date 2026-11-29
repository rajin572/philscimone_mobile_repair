import React from "react";
import Footer from "../../components/shared/Footer";
import Navbar from "../../components/shared/Navbar";
import { Toaster } from "sonner";
import "@ant-design/v5-patch-for-react-19";
import Container from "@/components/ui/Container";
import Image from "next/image";
import { AllImages } from "../../../public/assets/AllImages";

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div>
      <div className="relative">
        <Image
          src={AllImages?.backgroundMain}
          alt="background"
          className="fixed h-screen w-full -z-10"
          draggable={false}
          fetchPriority="high"
          priority={true}
        />
        <div
          className="fixed h-screen w-full  -z-10"
          style={{
            background: "rgba(255, 255, 255, 0)", // semi-transparent background
            backdropFilter: "blur(20px)", // apply the blur effect
            borderRadius: "0px", // optional: for a rounded corner effect
          }}
        ></div>
        <div className="fixed top-0 z-50 w-full">
          <Navbar />
        </div>
        <div>
          <Container>{children}</Container>
        </div>
        <Footer />
        <Toaster />
      </div>
    </div>
  );
};

export default MainLayout;
