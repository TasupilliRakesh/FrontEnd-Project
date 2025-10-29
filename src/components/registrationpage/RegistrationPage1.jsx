import React from "react";
import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";
import RegistrationPage from "./RegistrationPage";
import { useSelector } from "react-redux";

const RegistrationPage1 = () => {
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  return (
    <div>
      <Dashboard />
      <div className="flex">
        <Sidebar />
        <div
          className="overflow-x-auto w-full py-8 bg-[#252525]"
          style={{ height: timelineHeight }}
        >
          <RegistrationPage />
        </div>
      </div>
    </div>
  );
};

export default RegistrationPage1;
