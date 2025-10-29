import React from "react";
import Dashboard from "../dashboard/Dashboard";

import Sidebar from "../sidebar/Sidebar";
import UpdateUser from "./updateUser";
import { useSelector } from "react-redux";

const Advance = () => {
  const { timelineHeight } = useSelector(
    (states) => states.rootReducer.dashboardReducer
  );
  return (
    <div>
      <Dashboard />
      <div className="flex" style={{ height: timelineHeight }}>
        <Sidebar />
        <div className="overflow-x-auto w-full py-8 bg-[#38373D] flex justify-center">
          <UpdateUser />
        </div>
      </div>
    </div>
  );
};

export default Advance;
