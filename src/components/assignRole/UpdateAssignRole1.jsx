import React from "react";
import Dashboard from "../dashboard/Dashboard";

import Sidebar from "../sidebar/Sidebar";

//import AdvancePage from "./AdvancePage";
import { useSelector } from "react-redux";
import UpdateAssignRole from "./UpdateAssignRole";
const UpdateAssignRole1 = () => {
  const { timelineHeight } = useSelector(
    (states) => states.rootReducer.dashboardReducer
  );
  return (
    <div>
      <Dashboard />
      <div className="flex" style={{ height: timelineHeight }}>
        <Sidebar />
        <div className="overflow-x-auto w-full py-8   justify-center ">
          <UpdateAssignRole />
        </div>
      </div>
    </div>
  );
};
export default UpdateAssignRole1;
