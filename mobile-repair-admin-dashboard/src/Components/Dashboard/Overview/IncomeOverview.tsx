import { useState } from "react";
import Bar_Chart from "../../Chart/BarChart";
import YearOption from "../../../utils/YearOption";
import { useGetOverallStatisticsQuery } from "../../../redux/features/dashboard/dashboardApi";

const IncomeOverview = () => {
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState(currentYear);

  const { data } = useGetOverallStatisticsQuery({ year }, { skip: !year });
  console.log(year);
  const allData = data?.data?.monthlyStats;
  return (
    <div
      className="w-full p-3 bg-transparent rounded-lg flex flex-col border border-base-color"
      style={{ boxShadow: "0px 0px 3px 0.5px #00000010" }}
    >
      <div className="flex justify-between items-center text-base-color my-2">
        <div className="flex items-center gap-10">
          <p className="text-xl sm:text-2xl lg:text-3xl  text-[#B0B0B0] font-bold ">
            Analytics
          </p>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-secondary-color"></div>
            <p className="text-sm sm:text-base lg:text-lg text-secondary-color font-semibold">
              Total Service
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-primary-color"></div>
            <p className="text-sm sm:text-base lg:text-lg text-primary-color font-semibold">
              Total Tecnician{" "}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div>
            <YearOption currentYear={currentYear} setThisYear={setYear} />
          </div>
        </div>
      </div>
      <p className="text-lg sm:text-xl lg:text-2xl  text-base-color/80 mb-10">
        Overall Service
      </p>
      <div>
        <Bar_Chart allData={allData} />
      </div>
    </div>
  );
};

export default IncomeOverview;
