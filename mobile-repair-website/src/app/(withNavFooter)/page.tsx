import Banner from "@/components/Home/Banner";
import Locations, { ILocation } from "@/components/Home/Locations";
import Order from "@/components/Home/Order";
import { fetchWithAuth } from "@/lib/fetchWraper";

const HomePage = async () => {
  const res = await fetchWithAuth(`/manage_location/all`, {
    next: {
      revalidate: 0,
    },
  });
  const data = await res.json();

  const allLocations: ILocation[] = data?.data;

  console.log(allLocations);
  return (
    <div className="">
      <Banner />
      <Order />
      <Locations allLocations={allLocations} />
    </div>
  );
};

export default HomePage;
