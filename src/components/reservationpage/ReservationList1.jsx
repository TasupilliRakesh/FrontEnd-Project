import React from "react";
import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";

import ReservationList from "./ReservationList";
import { useSelector } from "react-redux";

const ReservationList1 = () => {
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  return (
    <div>
      <Dashboard />
      <div className="flex">
        <Sidebar />
        <div
          className="overflow-x-auto w-full py-8 bg-[#38373D] flex justify-center"
          style={{ height: timelineHeight }}
        >
          <ReservationList />
        </div>
      </div>
    </div>
  );
};

export default ReservationList1;
