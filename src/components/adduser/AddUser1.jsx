import React from "react";
import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";
import Adduser from "./Adduser";
import { useSelector } from "react-redux";

const AddUser1 = () => {
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  return (
    <div>
      <Dashboard />
      <div className="flex" style={{ height: timelineHeight }}>
        <Sidebar />
        <div className="overflow-x-auto w-full py-8 bg-[#38373D] flex justify-center">
          <Adduser />
        </div>
      </div>
    </div>
  );
};

export default AddUser1;
