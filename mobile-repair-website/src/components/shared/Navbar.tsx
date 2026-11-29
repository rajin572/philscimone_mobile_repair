"use client";

import Container from "@/components/ui/Container";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AllImages } from "../../../public/assets/AllImages";
import * as motion from "motion/react-client";
import { useScroll, useMotionValueEvent } from "motion/react";
import { AiOutlineDollarCircle } from "react-icons/ai";

const Navbar: React.FC = () => {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (previous !== undefined && latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }

    if (latest > 10) {
      setScrolled(true);
    } else setScrolled(false);
  });

  return (
    <motion.div
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={`z-[99999999] text-base-color ${scrolled ? "duration-300  py-1.5" : " duration-300 py-0.5"
        } ${scrolled
          ? "bg-transparent backdrop-blur-2xl bg-opacity-50"
          : "bg-transparent"
        }`}
    >
      <Container>
        <header className="text-base mx-auto  flex justify-between items-center z-[99999] ">
          {/* //*Company name */}
          <div>
            <Link href="https://technician.mobilephonerepair.org/" target="_blank" className=" cursor-pointer">
              <Image
                src={AllImages.technician}
                alt="logo"
                width={1000}
                height={1000}
                sizes="100vw"
                className="w-10"
              />
            </Link>
          </div>
          {/* //*Nav links */}
          <nav className="w-full flex items-center justify-center">
            {" "}
            <Link href="/" className=" cursor-pointer">
              <Image
                src={AllImages.logo}
                alt="logo"
                width={1000}
                height={1000}
                sizes="100vw"
                className="w-40"
              />
            </Link>
          </nav>
          <Link href="/pricing" className="flex flex-col items-center">
            <AiOutlineDollarCircle size={25} />
            <p className="text-base font-semibold">Pricing</p>
          </Link>
        </header>
      </Container>
    </motion.div>
  );
};

export default Navbar;
