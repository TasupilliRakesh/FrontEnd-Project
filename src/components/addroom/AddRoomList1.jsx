import React from "react";
import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";
import AddRoomList from "./AddRoomList";
import { useSelector } from "react-redux";

const AddRoomList1 = () => {
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  return (
    <div>
      <Dashboard />
      <div className="flex">
        <Sidebar />
        <div
          className="overflow-x-auto w-full bg-[#38373D] overflow-y-auto flex justify-center py-8"
          style={{ height: timelineHeight }}
        >
          <AddRoomList />
        </div>
      </div>
    </div>
  );
};

export default AddRoomList1;
