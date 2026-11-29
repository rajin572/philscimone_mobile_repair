import Image from "next/image";
import { AllIcons } from "../../../public/assets/AllImages";

export default function Banner() {
  const cards = [
    {
      id: 1,
      icon: AllIcons.screenRepair,
      title: "Screen Repair",
      description:
        "Get your cracked screen repaired with trusted, genuine parts",
    },
    {
      id: 2,
      icon: AllIcons.batteryReplacement,
      title: "Battery Replacement",
      description:
        "Bring your device back to life with original battery replacements",
    },
    {
      id: 3,
      icon: AllIcons.chargingPort,
      title: "Charging Port",
      description: "Professional repair for charging problems and loose ports",
    },
    {
      id: 4,
      icon: AllIcons.waterDamage,
      title: "Water Damage",
      description: "Professional recovery solutions for water-damaged gadgets",
    },
    {
      id: 5,
      icon: AllIcons.softwareIssues,
      title: "Software Issues",
      description:
        "Professional solutions for software issues and performance tuning",
    },
    {
      id: 6,
      icon: AllIcons.generalRepairs,
      title: "General Repairs",
      description: "Comprehensive repair services for all mobile device issues",
    },
  ];
  return (
    <div className="min-h-screen flex flex-col justify-center items-center w-full !z-10">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-base-color !mt-40">
        Get Started
      </h1>
      <h4 className="text-base sm:text-lg lg:text-xl xl:text-2xl my-5 text-base-color">
        Expert repair solutions for every leading smartphone brand
      </h4>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards?.map((card) => (
          <div
            key={card.id}
            className="border border-base-color rounded-xl p-7 space-y-4"
          >
            <div className="p-3 bg-base-color w-fit rounded-full">
              <Image
                src={card.icon}
                alt={card.title}
                width={0}
                height={0}
                sizes="100vw"
                className="w-auto"
              />
            </div>
            <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-base-color">
              {card.title}
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-base-color">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
