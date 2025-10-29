import React from "react";
import Dashboard from "../dashboard/Dashboard";

//import AdvancePage   from   "./AdvancePage";
import Sidebar from "../sidebar/Sidebar";
import { useSelector } from "react-redux";
import UserHistory from "./userHistory";
const UserHistory1 = () => {
  const { timelineHeight } = useSelector(
    (states) => states.rootReducer.dashboardReducer
  );
  return <UserHistory />;
};
export default UserHistory1;
