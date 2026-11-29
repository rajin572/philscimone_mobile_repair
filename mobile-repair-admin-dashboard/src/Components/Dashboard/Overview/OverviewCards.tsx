import { MdOutlineMiscellaneousServices } from "react-icons/md";
import { FaTools, FaUsersCog } from "react-icons/fa";
import YearOption from "../../../utils/YearOption";
import { useState } from "react";
import { useGetMonthlyStatisticsQuery } from "../../../redux/features/dashboard/dashboardApi";
import { Link } from "react-router-dom";

const OverviewCards = () => {
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState(currentYear);

  const { data } = useGetMonthlyStatisticsQuery({ year }, { skip: !year });

  const allData = data?.data;

  const countData = [
    {
      id: 1,
      background: "#ffffff",
      name: "Total Service",
      icon: (
        <MdOutlineMiscellaneousServices className="size-7 text-base-color" />
      ),
      count: allData?.totalServiceOrders,
      link: "/admin/customer-management",
    },
    {
      id: 2,
      background: "#ffffff",
      name: "Total Technicians",
      icon: <FaTools className="size-7 text-base-color" />,
      count: allData?.totalTechnicians,
      link: "/admin/technicians/all-technicians",
    },
    {
      id: 3,
      background: "#ffffff",
      name: "Technician Requests",
      icon: <FaUsersCog className="size-7 text-base-color" />,
      count: allData?.totalPendingTechnicians,
      link: "/admin/technicians/technicians-request",
    },
  ];
  return (
    <div>
      <div className="flex items-end justify-end gap-2 mb-5">
        <div>
          <YearOption currentYear={currentYear} setThisYear={setYear} />
        </div>
      </div>
      <div className="flex flex-col md:flex-row gap-10 lg:gap-20 mb-5 ">
        {/* Company  */}
        {countData.map((item) => (
          <Link key={item.id} to={item.link} className="w-full">
            <div
              key={item.id}
              className={`flex  rounded-2xl w-full my-2 lg:my-0 flex-1 border border-[#E1E1E1] p-6 text-base-color`}
              style={{
                boxShadow: "0px 0px 3px 0.5px #00000010",
              }}
            >
              <div className="!w-full flex flex-col items-center justify-center">
                <div className="flex items-center justify-between p-3 bg-[#B0B0B044] rounded-full w-fit mb-2">
                  <div>{item?.icon}</div>
                </div>
                <p className="text-base sm:text-lg lg:text-xl  font-semibold mb-1  tracking-tight text-nowrap">
                  {item.name}
                </p>
                <p className="text-2xl sm:text-3xl lg:text-4xl text-[#B0B0B0] font-bold capitalize">
                  {item.count}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default OverviewCards;
