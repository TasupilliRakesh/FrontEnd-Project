import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchFixtarrifType,
  deleteFixtariffType,
} from "../../redux/reducers/fixtariffTypeSlice";
import statusCodes from "../../utils/statusCodes";
import { MdEdit, MdDelete } from "react-icons/md";

const FixTarrifList = () => {
  const [name, setName] = useState("");
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  const dispatch = useDispatch();
  const { fetchData, deleteData } = useSelector(
    (state) => state.rootReducer.fixtariffTypeReducer
  );
  const { fetchFixTypeData, fixTypeDataFetchStatus } = fetchData;
  const { deleteFixTypeData, fixTypeDataDeleteStatus } = deleteData;
  useEffect(() => {
    getData();
  }, [dispatch]);

  const getData = () => {
    dispatch(fetchFixtarrifType());
  };
  useEffect(() => {
    if (fixTypeDataDeleteStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [fixTypeDataDeleteStatus]);
  const onDelete = (role) => {
    dispatch(deleteFixtariffType(role.fixTarrifId));
  };

  const roles = [
    { id: 1, name: "Ac" },
    { id: 2, name: "Non-Ac" },
    { id: 3, name: "Ac" },
    { id: 4, name: "Ac" },
    { id: 5, name: "Non-Ac" },
    { id: 6, name: "Ac" },
  ];

  const formatTheTime = (hour, minute) => {
    const formattedHours = hour.toString().padStart(2, "0");
    const formattedMinutes = minute.toString().padStart(2, "0");
    return `${formattedHours}:${formattedMinutes}`;
  };

  return (
    <div className="text-white">
      <div>
        <h1 className="text-[31px] font-semibold text-center mt-3">
          Fix Tariff <span className="text-red-500">List</span>
        </h1>
      </div>

      <div className="p-4 w-full flex flex-col gap-4 items-center">
        <div className="w-full sm:w-[79%] lg:w-[77.3%] overflow-x-auto">
          <div className="min-w-[1400px]">
            <div className="bg-[#1E2D2B] text-white rounded-full flex items-center justify-between px-1 py-1 sm:py-3 shadow-md">
              <div className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-4 w-[19%] sm:w-[7%] lg:w-[11%]">
                <input type="checkbox" />
                <span className="text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  SL
                </span>
              </div>
              <div className="w-[25%] sm:w-[19%] lg:w-[17%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Company Name
              </div>
              <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Booking Type
              </div>
              <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Early Check-In Start Time
              </div>
              <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Early Check-In End Time
              </div>
              <div className="w-[19%] lg:w-[11%] sm:w-[13%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Amount
              </div>
              <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Check-In Start Timer
              </div>
              <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Check-Out Ending Timer
              </div>
              <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Room Type
              </div>
              <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Single Person Rate
              </div>
              <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Double Person Rate
              </div>
              <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Triple Person Rate
              </div>
              <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Gross Amount
              </div>
              <div className="w-[9%] sm:w-[9%] lg:w-[7%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Tax%
              </div>
              <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Invoices
              </div>
              <div className="w-[19%] lg:w-[11%] sm:w-[13%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Action
              </div>
            </div>
            <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[430px] overflow-y-auto">
              {Array.isArray(fetchFixTypeData) &&
                fetchFixTypeData.map((role, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between px-1 py-5 border-b last:border-b-0 hover:bg-gray-100 transition text-black"
                  >
                    <div className="flex justify-evenly items-center sm:gap-1 lg:gap-4 w-[19%] sm:w-[7%] lg:w-[11%]">
                      <input type="checkbox" />
                      <span className="lg:text-[13.7px]">{index + 1}</span>
                    </div>
                    <div className="w-[25%] sm:w-[19%] lg:w-[17%] text-center text-[13.7px] font-medium">
                      {role.companyName}
                    </div>
                    <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[13.7px] font-medium">
                      {role.bookingType}
                    </div>
                    <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[13.7px] font-medium">
                      {role.earlyCheckInStartTime?.[0]} :
                      {role.earlyCheckInStartTime?.[1]}
                    </div>
                    <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[13.7px] font-medium">
                      {formatTheTime(
                        role.earlyCheckInEndTime[0],
                        role.earlyCheckInEndTime[1]
                      )}
                    </div>
                    <div className="w-[19%] lg:w-[11%] sm:w-[13%] text-center text-[13.7px] font-medium">
                      {role.earlyCheckInAmount}
                    </div>
                    <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[13.7px] font-medium">
                      {role.checkInTime[2]}-{role.checkInTime[1]}-
                      {role.checkInTime[0]} / {role.checkInTime[3]}:
                      {role.checkInTime[4]}
                    </div>
                    <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[13.7px] font-medium">
                      {role.checkoutTime[2]}-{role.checkoutTime[1]}-
                      {role.checkoutTime[0]} / {role.checkoutTime[3]}:
                      {role.checkInTime[4]}
                    </div>
                    <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[13.7px] font-medium">
                      {role.roomType}
                    </div>
                    <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[13.7px] font-medium">
                      {role.singlePersonRate}
                    </div>
                    <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[13.7px] font-medium">
                      {role.doublePersonRate}
                    </div>
                    <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[13.7px] font-medium">
                      {role.triplePersonRate}
                    </div>
                    <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[13.7px] font-medium">
                      {role.grossAmount}
                    </div>
                    <div className="w-[9%] sm:w-[9%] lg:w-[7%] text-center text-[13.7px] font-medium">
                      {role.taxPercentage}%
                    </div>
                    <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[13.7px] font-medium">
                      {role.invoices}
                    </div>
                    <div className="w-[19%] lg:w-[11%] sm:w-[9%] flex gap-4 justify-evenly items-center">
                      <MdEdit
                        onClick={() => {
                          setName({
                            companyName: role.companyName,
                            bookingType: role.bookingType,
                            earlyCheckInStartTime: role.earlyCheckInStartTime,
                            earlyCheckInEndTime: role.earlyCheckInEndTime,
                            earlyCheckInAmount: role.earlyCheckInAmount,
                            checkInTime: role.checkInTime,
                            checkoutTime: role.checkoutTime,
                            roomType: role.roomType,
                            singlePersonRate: role.singlePersonRate,
                            doublePersonRate: role.doublePersonRate,
                            triplePersonRate: role.triplePersonRate,
                            grossAmount: role.grossAmount,
                            taxPercentage: role.taxPercentage,
                            invoices: role.invoices,
                          });

                          setUpdatingMode({
                            isUpdatingModeOn: true,
                            fixTypeData: role,
                          });
                        }}
                        className="text-[#1E2D2B] cursor-pointer"
                        size={16}
                      />
                      <MdDelete
                        onClick={() => onDelete(role)}
                        className="text-[#F5002F] cursor-pointer"
                        size={16}
                      />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FixTarrifList;
