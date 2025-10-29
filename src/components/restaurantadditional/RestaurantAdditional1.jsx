import React, { useRef } from "react";
import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";
import RestaurantAdditional from "./RestaurantAdditional";
import { useSelector } from "react-redux";

const RestaurantAdditional1 = () => {
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  const restaurantContainerRef = useRef(null);
  return (
    <div>
      <Dashboard />
      <div className="flex">
        <Sidebar />
        <div
          className="overflow-x-auto w-full py-8 bg-[#38373D]"
          style={{ height: timelineHeight }}
          ref={restaurantContainerRef}
        >
          <RestaurantAdditional restaurantContainerRef={restaurantContainerRef} />
        </div>
      </div>
    </div>
  );
};

export default RestaurantAdditional1;
