import React from "react";
import { MdEdit, MdDelete } from "react-icons/md";

const AddRoomList = () => {
  const roles = [
    { id: 1, name: "Ac" },
    { id: 2, name: "Non-Ac" },
    { id: 3, name: "Ac" },
    { id: 4, name: "Ac" },
    { id: 5, name: "Non-Ac" },
    { id: 6, name: "Ac" },
  ];

  return (
    <div className="bg-[#252525] w-[80%] h-fit">
      <div>
        <h1 className=" text-[31px] text-white font-semibold text-center mt-3">
          Room <span className="text-red-500">List</span>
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
                Booking ID
              </div>
              <div className="w-[9%] sm:w-[9%] lg:w-[7%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Room No
              </div>
              <div className="w-[9%] sm:w-[9%] lg:w-[7%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Room Type
              </div>
              <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Blinking Time
              </div>
              <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                No. Of Persons
              </div>
              <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Complementary
              </div>
              <div className="w-[19%] lg:w-[11%] sm:w-[13%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Payment Status
              </div>
              <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Payment Mode
              </div>
              <div className="w-[19%] lg:w-[11%] sm:w-[13%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Action
              </div>
            </div>
            <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-fit overflow-y-auto">
              {roles.map((role, index) => (
                <div
                  key={role.id}
                  className="flex items-center justify-between px-1 py-5 border-b last:border-b-0 hover:bg-gray-100 transition"
                >
                  <div className="flex justify-evenly items-center sm:gap-1 lg:gap-4 w-[19%] sm:w-[7%] lg:w-[11%]">
                    <input type="checkbox" />
                    <span className="lg:text-[13.7px]">{index + 1}</span>
                  </div>
                  <div className="w-[25%] sm:w-[19%] lg:w-[17%] text-center text-[13.7px] font-medium">
                    {role.name}
                  </div>
                  <div className="w-[9%] sm:w-[9%] lg:w-[7%] text-center text-[13.7px] font-medium">
                    {role.name}
                  </div>
                  <div className="w-[9%] sm:w-[9%] lg:w-[7%] text-center text-[13.7px] font-medium">
                    {role.name}
                  </div>
                  <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[13.7px] font-medium">
                    {role.name}
                  </div>
                  <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[13.7px] font-medium">
                    {role.name}
                  </div>
                  <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[13.7px] font-medium">
                    {role.name}
                  </div>
                  <div className="w-[19%] lg:w-[11%] sm:w-[13%] text-center text-[13.7px] font-medium">
                    {role.name}
                  </div>
                  <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[13.7px] font-medium">
                    {role.name}
                  </div>
                  <div className="w-[19%] lg:w-[11%] sm:w-[9%] flex gap-4 justify-evenly items-center">
                    <MdEdit
                      className="text-[#1E2D2B] cursor-pointer"
                      size={16}
                    />
                    <MdDelete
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

export default AddRoomList;
