import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Waitlist from "../components/Waitlist";

const Dashboard = () => {
  const [width, setWidth] = useState(false);

  return (
    <div className="bg-[#F8FAFC] h-dvh]">
      <div className="flex h-dvh">
        <div
          className={`${
            width ? " w-fit " : "w-[17%]"
          } max-xl:w-fit  transition-all duration-1000 ease-in-out`}
        >
          <Sidebar setWidth={setWidth} />
        </div>
        <div className={` ${width ? "w-full" : "  w-[83%] "} max-xl:w-full  `}>
          <Waitlist width={width} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
