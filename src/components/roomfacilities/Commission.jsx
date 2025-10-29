import React from 'react'
import { useState } from 'react'
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";

const Commission = () => {
    const [name, setName] = useState("");
  const roles = [
    { id: 1, name: 'Ac' },
    { id: 2, name: 'Non-Ac' },
    { id: 3, name: 'Ac' },
    { id: 4, name: 'Ac' },
    { id: 5, name: 'Non-Ac' },
    { id: 6, name: 'Ac' },
  ];
  return (
    <div>
        <div className="lg:flex m-auto lg:justify-between mt-11 flex-wrap lg:w-[70%]">
        <div className="flex mt-1 justify-center m-auto items-center gap-3 sm:gap-3 lg:gap-5 w-fit">
            <h1 className="w-[207px] sm:w-[259px] lg:w-[135px] text-[12.1px] sm:text-[17px] lg:text-[14.1px] font-semibold">Company Name <span className="text-red-500">*</span></h1>
            <input
            id="name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Eg: AC"
            required
            className="w-full border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[25px] sm:h-[41px] lg:h-[33px] lg:w-[250px]"
            // focus:outline-none focus:ring-2 focus:ring-gray-400
          />
        </div>
        <div className="flex mt-1 justify-center m-auto items-center gap-3 sm:gap-3 lg:gap-5 w-fit">
            <h1 className="w-[207px] sm:w-[259px] lg:w-[135px] text-[12.1px] sm:text-[17px] lg:text-[14.1px] font-semibold">Commission% <span className="text-red-500">*</span></h1>
            <input
            id="name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Eg: AC"
            required
            className="w-full border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[25px] sm:h-[41px] lg:h-[33px] lg:w-[250px]"
            // focus:outline-none focus:ring-2 focus:ring-gray-400
          />
        </div>
        <div className="flex mt-1 justify-center m-auto items-center gap-3 sm:gap-3 lg:gap-5 w-fit">
            <h1 className="w-[207px] sm:w-[259px] lg:w-[135px] text-[12.1px] sm:text-[17px] lg:text-[14.1px] font-semibold">Commission GST <span className="text-red-500">*</span></h1>
            <input
            id="name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Eg: AC"
            required
            className="w-full border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[25px] sm:h-[41px] lg:h-[33px] lg:w-[250px]"
            // focus:outline-none focus:ring-2 focus:ring-gray-400
          />
        </div>
        <div className="flex mt-1 justify-center m-auto items-center gap-3 sm:gap-3 lg:gap-5 w-fit">
            <h1 className="w-[207px] sm:w-[259px] lg:w-[135px] text-[12.1px] sm:text-[17px] lg:text-[14.1px] font-semibold">TDS <span className="text-red-500">*</span></h1>
            <input
            id="name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Eg: AC"
            required
            className="w-full border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[25px] sm:h-[41px] lg:h-[33px] lg:w-[250px]"
            // focus:outline-none focus:ring-2 focus:ring-gray-400
          />
        </div>
        <div className="flex mt-1 justify-center m-auto items-center gap-3 sm:gap-3 lg:gap-5 w-fit">
            <h1 className="w-[207px] sm:w-[259px] lg:w-[135px] text-[12.1px] sm:text-[17px] lg:text-[14.1px] font-semibold">TCS <span className="text-red-500">*</span></h1>
            <input
            id="name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Eg: AC"
            required
            className="w-full border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[25px] sm:h-[41px] lg:h-[33px] lg:w-[250px]"
            // focus:outline-none focus:ring-2 focus:ring-gray-400
          />
        </div>
        <div className="flex mt-1 justify-center m-auto items-center gap-3 sm:gap-3 lg:gap-5 w-fit">
            <h1 className="w-[207px] sm:w-[259px] lg:w-[135px] text-[12.1px] sm:text-[17px] lg:text-[14.1px] font-semibold">Total Commission <span className="text-red-500">*</span></h1>
            <input
            id="name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Eg: AC"
            required
            className="w-full border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[25px] sm:h-[41px] lg:h-[33px] lg:w-[250px]"
            // focus:outline-none focus:ring-2 focus:ring-gray-400
          />
        </div>
        </div>
        <div className="m-auto flex justify-center items-center">
            <button className="w-[70px] sm:w-[91px] lg:w-[99px] h-[31px] sm:h-[35px] lg:h-[39px] sm:text-[19px] text-[17px] text-[white] bg-[#1E2D2B] mt-9 sm:mt-9 lg:mt-9 rounded-[10px]">Save</button>
        </div>


    <div className="p-4 w-full flex flex-col gap-4 items-center">
        <div className="w-full sm:w-[79%] lg:w-[77.3%] overflow-x-auto">
          <div className="min-w-[1000px]">
            <div className="bg-[#1E2D2B] text-white rounded-full flex items-center justify-between px-1 py-1 sm:py-3 shadow-md">
              <div className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-4 w-[19%] sm:w-[7%] lg:w-[11%]">
                <input type="checkbox" />
                <span className="text-[11px] sm:text-[13.9px] lg:text-[13.7px]">SL</span>
              </div>
              <div className="w-[25%] sm:w-[19%] lg:w-[17%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">Company Name</div>
              <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">Commission</div>
              <div className="w-[25%] sm:w-[19%] lg:w-[17%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">Commission GST</div>
              <div className="w-[9%] sm:w-[9%] lg:w-[7%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">TDS</div>
              <div className="w-[9%] sm:w-[9%] lg:w-[7%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">TCS</div>
              <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">Total Commission</div>
              <div className="w-[19%] lg:w-[11%] sm:w-[13%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">Action</div>
            </div>
            <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto">
              {roles.map((role, index) => (
                <div key={role.id} className="flex items-center justify-between px-1 py-3 border-b last:border-b-0 hover:bg-gray-100 transition">
                  <div className="flex justify-evenly items-center sm:gap-1 lg:gap-4 w-[19%] sm:w-[7%] lg:w-[11%]">
                    <input type="checkbox" />
                    <span className="lg:text-[13.7px]">{index + 1}</span>
                  </div>
                  <div className="w-[25%] sm:w-[19%] lg:w-[17%] text-center text-[13.7px] font-medium">{role.name}</div>
                  <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[13.7px] font-medium">{role.name}</div>
                  <div className="w-[25%] sm:w-[19%] lg:w-[17%] text-center text-[13.7px] font-medium">{role.name}</div>
                  <div className="w-[9%] sm:w-[9%] lg:w-[7%] text-center text-[13.7px] font-medium">{role.name}</div>
                  <div className="w-[9%] sm:w-[9%] lg:w-[7%] text-center text-[13.7px] font-medium">{role.name}</div>
                  <div className="w-[23%] sm:w-[15%] lg:w-[17%] text-center text-[13.7px] font-medium">{role.name}</div>
                  <div className="w-[19%] lg:w-[11%] sm:w-[9%] flex gap-4 justify-evenly items-center">
                    <MdEdit className="text-[#1E2D2B] cursor-pointer" size={16} />
                    <MdDelete className="text-[#F5002F] cursor-pointer" size={16} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

        
      </div>
  )
}

export default Commission
