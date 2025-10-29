import React, { useRef } from "react";
import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";
import NewCompany from "./NewCompany";
import { useSelector } from "react-redux";

const NewCompany1 = () => {
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  const newCompanyContainerRef = useRef(null);
  return (
    <div>
      <Dashboard />
      <div className="flex">
        <Sidebar />
        <div
          className="overflow-x-auto w-full py-8 bg-[#38373D]"
          style={{ height: timelineHeight }}
          ref={newCompanyContainerRef}
        >
          <NewCompany newCompanyContainerRef={newCompanyContainerRef} />
        </div>
      </div>
    </div>
  );
};

export default NewCompany1;
