"use client";
import Image from "next/image";
import { AllImages } from "../../../public/assets/AllImages";
import Container from "../ui/Container";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="relative">
      <footer
        className=" py-16 bg-transparent"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0),rgba(255, 255, 255, 0), rgba(0, 0, 0, 0.7)",
        }}
      >
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="">
              <Image
                src={AllImages.logo}
                alt="logo"
                width={0}
                height={0}
                sizes="100vw"
                className="w-auto"
              />
            </div>
            <div className="w-full text-primary-color">
              <div className="text-center">
                <h1 className="text-base sm:text-lg lg:text-xl mb-2">
                  Mobile Repair
                </h1>
                <p className="text-sm sm:text-base lg:text-lg">
                  On-site professional repair for your mobile devices
                </p>
              </div>
              <div className="border-t border-primary-color my-5 w-[50%] mx-auto"></div>
              <div className="text-center">
                <p className="text-xs sm:text-sm lg:text-base">
                  All rights reserved 2025-{currentYear}
                </p>
              </div>
            </div>
            <Link href="https://technician.mobilephonerepair.org/" target="_blank" className="flex flex-col items-center gap-3">
              <Image
                src={AllImages.technician}
                alt="logo"
                width={0}
                height={0}
                sizes="100vw"
                className="w-auto h-10"
              />
              <p className="text-base-color text-xs sm:text-sm lg:text-base text-nowrap">
                Tech Portal
              </p>
            </Link>
          </div>
        </Container>
      </footer>
    </div>
  );
}
