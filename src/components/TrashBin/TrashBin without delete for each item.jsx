import React from "react";
import { FaSearch } from "react-icons/fa";
import { VscDebugRestart } from "react-icons/vsc";
import "./TrashBin.css";
const dummyData = [
  {
    customerName: "Akhil",
    bookingStatus: "Reserved",
    bookingId: "HMB889",
  },
  {
    customerName: "Akhil",
    bookingStatus: "Reserved",
    bookingId: "HMB889",
  },
  {
    customerName: "Akhil",
    bookingStatus: "Reserved",
    bookingId: "HMB889",
  },
  {
    customerName: "Akhil",
    bookingStatus: "Reserved",
    bookingId: "HMB889",
  },
  {
    customerName: "Akhil",
    bookingStatus: "Reserved",
    bookingId: "HMB889",
  },
  {
    customerName: "Akhil",
    bookingStatus: "Reserved",
    bookingId: "HMB889",
  },
  {
    customerName: "Akhil",
    bookingStatus: "Reserved",
    bookingId: "HMB889",
  },
  {
    customerName: "Akhil",
    bookingStatus: "Reserved",
    bookingId: "HMB889",
  },
];

const TrashBin = () => {
  const buttonStyle = "text-white bg-black rounded-md text-sm p-1 block";

  return (
    <div className="px-5">
      <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-center mb-3 ">
        Trash <span className="text-red-500">Bin </span>
      </h1>
      <button
        className={`${buttonStyle} ml-auto mb-2 text-xs md:text-sm hidden md:block`}
      >
        Delete Permanently
      </button>
      <div className="flex flex-col justify-between items-center gap-4 md:gap-0 md:flex-row md:items-end ">
        <div>
          {/* <p className="text-sm">Search here</p> */}
          <div className="flex items-center border border-black pl-2 rounded-md overflow-hidden">
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent w-24 lg:w-96  border-r-1 border-black"
            />
            <button className="bg-gray-200 self-stretch px-4">
              <FaSearch />
            </button>
          </div>
        </div>
        <button
          className={`${buttonStyle} ml-auto text-xs md:text-sm block md:hidden`}
        >
          Delete Permanently
        </button>
        <button className={`${buttonStyle} ml-0 text-xs md:text-sm`}>
          Select All
        </button>
        <button
          className={`${buttonStyle} flex items-center gap-2 text-xs md:text-sm`}
        >
          <VscDebugRestart className="text-sm md:text-lg" />
          Restore All
        </button>
      </div>

      <div className="table-container mt-10 text-xs md:text-sm">
        <div className="w-full table-inner-div">
          <table className="styled-table">
            <thead className="shadow-lg">
              <tr>
                <th className="p-3 py-3 md:py-1 rounded-l-md">
                  <div className="flex justify-center gap-2">
                    <input type="checkbox" />S No.
                  </div>
                </th>
                <th>Customer Name</th>
                <th>Booking Status</th>
                <th>Booking ID</th>
                <th className="rounded-r-md">Restore</th>
              </tr>
            </thead>
            <tbody>
              {dummyData.map((item, index) => (
                <tr key={index} className="text-center">
                  <td className="p-3 py-1 rounded-l-md border-l-2">
                    <div className="flex justify-center gap-2">
                      <input type="checkbox" />
                      {index + 1}
                    </div>
                  </td>
                  <td>{item.customerName}</td>
                  <td>{item.bookingStatus}</td>
                  <td>{item.bookingId}</td>
                  <td className="border-r-2">
                    <button>
                      <VscDebugRestart />
                    </button>
                  </td>
                </tr>
              ))}
              <tr>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TrashBin;
