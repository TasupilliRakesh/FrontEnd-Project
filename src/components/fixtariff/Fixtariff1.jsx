import React, { useRef } from "react";
import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";
import Fixtariff from "./Fixtariff";
import { useSelector } from "react-redux";

const Fixtariff1 = () => {
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  const fixTariffContainerRef = useRef(null);
  return (
    <div>
      <Dashboard />
      <div className="flex">
        <Sidebar />
        <div
          className="overflow-x-auto w-full py-8 bg-[#38373D] text-white"
          style={{ height: timelineHeight }}
          ref={fixTariffContainerRef}
        >
          <Fixtariff fixTariffContainerRef={fixTariffContainerRef} />
        </div>
      </div>
    </div>
  );
};

export default Fixtariff1;
