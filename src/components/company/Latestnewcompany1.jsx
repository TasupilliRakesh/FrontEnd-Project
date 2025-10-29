import React from "react";
import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";
import Latestnewcompany from "./Latestnewcompany"
import { useSelector } from "react-redux";

const Latestnewcompany1 = () => {
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  return (
    <div>
      <Dashboard />
      <div className="flex">
        <Sidebar />
        <div
          className="overflow-x-auto w-full bg-[#38373D] py-8"
          style={{ height: timelineHeight }}
        >
          <Latestnewcompany />
        </div>
      </div>
    </div>
  );
};

export default Latestnewcompany1;
