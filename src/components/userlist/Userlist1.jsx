import React from "react";
import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";
import Userlist from "./Userlist";
import { useSelector } from "react-redux";

const Userlist1 = () => {
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  return (
    <div>
      <Dashboard />
      <div className="flex">
        <Sidebar />
        <div
          className="overflow-x-auto w-full py-8 flex justify-center bg-[#38373D]"
          style={{ height: timelineHeight }}
        >
          <Userlist />
        </div>
      </div>
    </div>
  );
};

export default Userlist1;
