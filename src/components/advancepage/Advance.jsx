import React, { useRef } from "react";
import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";
import AdvancePage from "./AdvancePage";
import { useSelector } from "react-redux";

const Advance = () => {
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  const advanceContainerRef = useRef(null);
  return (
    <div>
      <Dashboard />
      <div className="flex" style={{ height: timelineHeight }}>
        <Sidebar />
        <div className="overflow-x-auto w-full py-8 bg-[#38373D] flex justify-center"
          ref={advanceContainerRef}
          >
          <AdvancePage advanceContainerRef={advanceContainerRef} />
        </div>
      </div>
    </div>
  );
};

export default Advance;
