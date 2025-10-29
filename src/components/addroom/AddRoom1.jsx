import React from "react";
import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";
import Addroom from "./Addroom";
import { useSelector } from "react-redux";

const AddRoom1 = () => {
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  return (
    <div>
      <Dashboard />
      <div className="flex">
        <Sidebar />
        <div
          className="overflow-x-auto w-full flex justify-center bg-[#38373D] py-8"
          style={{ height: timelineHeight }}
        >
          <Addroom />
        </div>
      </div>
    </div>
  );
};

export default AddRoom1;
