import React from "react";
import Dashboard from "../../dashboard/Dashboard";

//import AdvancePage   from   "./AdvancePage";
import Sidebar from "../../sidebar/Sidebar";
import { useSelector } from "react-redux";
import AdditionalReciepts from "./addtionalReciepts";
const AdditionalReciepts1 = () => {
  const { timelineHeight } = useSelector(
    (states) => states.rootReducer.dashboardReducer
  );
  return (
    <div>
      <Dashboard />
      <div className="flex   " style={{ height: timelineHeight }}>
        <Sidebar />
        <div className="overflow-x-auto w-full justify-center">
          <AdditionalReciepts />
        </div>
      </div>
    </div>
  );
};
export default AdditionalReciepts1;
