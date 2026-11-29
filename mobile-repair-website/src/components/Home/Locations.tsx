import Image from "next/image";
import { AllImages } from "../../../public/assets/AllImages";
import AllLocationMap from "../ui/AllLocationMap";
import { MapLoader } from "../ui/MapLoader";

export interface ILocation {
  _id: string;
  name: string;
  address: string;
  location: {
    type: "Point";
    coordinates: [number, number]; // [lng, lat]
  };
  isDeleted: boolean;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  __v: number;
}

const Locations = ({ allLocations }: { allLocations: ILocation[] }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center  w-full !z-10 my-32">
      <div className="mt-8">
        <div className="border border-secondary-color rounded-lg">
          <MapLoader>
            <AllLocationMap locations={allLocations} />
          </MapLoader>
        </div>
      </div>
      <div className="justify-self-end">
        <div className="flex justify-end">
          <Image
            src={AllImages?.cloud}
            alt="cloud"
            width={200}
            height={200}
            sizes="100vw"
            className="w-auto -mb-4"
          />
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-base-color">
          Please check <span className="text-secondary-color"> Our</span> shop
          location.
        </h1>
        <h4 className="text-xs sm:text-sm lg:text-base xl:text-lg my-5 text-base-color">
          Our all the shop locations are share on here.
        </h4>
      </div>
    </div>
  );
};

export default Locations;
