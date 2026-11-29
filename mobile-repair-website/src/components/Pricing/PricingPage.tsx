import { getServerUrl } from "@/helpers/config/envConfig";
import { IPricing } from "@/types";
import Image from "next/image";

export default function PricingPage({ pricing }: { pricing: IPricing[] }) {
  const server = getServerUrl();
  console.log(server + pricing[0].icon);
  return (
    <div className="min-h-screen flex flex-col justify-center items-center w-full !z-10">
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
        {pricing?.map((card) => (
          <div
            key={card._id}
            className="border border-base-color rounded-xl p-7 space-y-4 w-full"
          >
            <div className="p-3 bg-base-color/50 w-fit rounded-full">
              <Image
                src={server + card.icon}
                alt={card.title}
                width={0}
                height={0}
                sizes="100vw"
                className="w-7 h-7 object-contain"
              />
            </div>
            <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-base-color">
              {card.title}
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-base-color">
              ${card.minPrice} - ${card.maxPrice}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
