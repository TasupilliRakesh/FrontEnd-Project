import React, { useState } from "react";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import RoomType from "../roomfacilities/RoomType";
import Complementary from "../roomfacilities/Complementary";
import PaymentStatus from "../roomfacilities/PaymentStatus";
import PaymentMethod from "../roomfacilities/PaymentMethod";
import RoomNumber from "../roomfacilities/RoomNumber";
import BookingType from "../roomfacilities/BookingType";
import Tax from "../roomfacilities/Tax";
import BookingID from "../roomfacilities/BookingID";
import BlinkingTime from "../roomfacilities/BlinkingTime";
import NoOfPersons from "../roomfacilities/NoOfPersons";
import RoomStatus from "../roomfacilities/RoomStatus";
// import Commission from "../roomfacilities/Commission"
import Services from "../roomfacilities/Services";
import IDProof from "../roomfacilities/IDProof";
import VisitingPurpose from "../roomfacilities/VisitingPurpose";
import TimeSettings from "../roomfacilities/TimeSettings";
import City from "../roomfacilities/City";
import State from "../roomfacilities/State";
import Citizenship from "../roomfacilities/Citizenship";
import GuestPhoto from "../roomfacilities/GuestPhoto";
// import Name from "./Name";
// import PhoneNo from "./PhoneNo";
import Reference from "./Reference";
import Invoice from "./Invoice";
import Department from "./Department";
import Company from "./Company";
import ReceiptNumber from "./ReceiptNumber";
import Refundvoucher from "./Refundvoucher";
import Logouttime from "./Logouttime";
import HotelName from "./HotelName";

const RoomFacilities = () => {
  const [selected, setSelected] = useState("");
  const [name, setName] = useState("");
  const roles = [
    { id: 1, name: "Ac" },
    { id: 2, name: "Non-Ac" },
    { id: 3, name: "Ac" },
  ];

  return (
    <>
      <div className="w-full">
        <div className="flex whitespace-nowrap mt-9 w-[85%] overflow-x-auto m-auto gap-3 sm:gap-5">
          <button
            id="roomType"
            onClick={() => setSelected("Room Type")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17px] pl-3 pr-3 h-[40px] ${
              selected === "Room Type"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Room Type
          </button>
          <button
            id="epCp"
            onClick={() => setSelected("Complementary")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17px] pl-3 pr-3  h-[40px] ${
              selected === "Complementary"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            EP/CP
          </button>
          <button
            id="paymentStatus"
            onClick={() => setSelected("Payment Status")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17px] pl-3 pr-3 h-[40px] ${
              selected === "Payment Status"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Payment Status
          </button>
          <button
            id="paymentMethod"
            onClick={() => setSelected("Payment Method")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17px] pl-3 pr-3 h-[40px] ${
              selected === "Payment Method"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Payment Method
          </button>
          <button
            onClick={() => setSelected("Room Number")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 h-[40px] ${
              selected === "Room Number"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Room Number
          </button>
          <button
            onClick={() => setSelected("Services")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 w-[130px] h-[40px] ${
              selected === "Services"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Services
          </button>
          <button
            onClick={() => setSelected("Booking Type")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 h-[40px] ${
              selected === "Booking Type"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Booking Type
          </button>
          {/* <button
            onClick={() => setSelected('Commission %')}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 w-[139px] h-[40px] ${selected === 'Commission %' ? 'bg-black text-white' : 'bg-white text-black'}`}
          >
            Commission %
          </button> */}
          {/* <button
            onClick={() => setSelected("Reference")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 w-[139px] h-[40px] ${
              selected === "Reference"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Reference
          </button> */}
          <button
            onClick={() => setSelected("Tax")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 w-[130px] h-[40px] ${
              selected === "Tax" ? "bg-black text-white" : "bg-white text-black"
            }`}
          >
            Tax
          </button>
          <button
            onClick={() => setSelected("Booking ID")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 w-[130px] h-[40px] ${
              selected === "Booking ID"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Booking ID
          </button>
          <button
            onClick={() => setSelected("Room Status")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 h-[40px] ${
              selected === "Room Status"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Room Status
          </button>
          <button
            onClick={() => setSelected("No. of Persons")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 h-[40px] ${
              selected === "No. of Persons"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            No. of Persons
          </button>
          {/* <button
            onClick={() => setSelected("Blinking Time In Mins")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 h-[40px] ${
              selected === "Blinking Time In Mins"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Blinking Time In Mins
          </button> */}
          <button
            onClick={() => setSelected("ID Proof")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 w-[139px] h-[40px] ${
              selected === "ID Proof"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            ID Proof
          </button>
          {/* <button
            onClick={() => setSelected("Guest Photo")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 h-[40px] ${
              selected === "Guest Photo"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Guest Photo
          </button> */}
          <button
            onClick={() => setSelected("Visiting Purpose")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 h-[40px] ${
              selected === "Visiting Purpose"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Visiting Purpose
          </button>
          {/* <button
            onClick={() => setSelected("Time Settings")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 h-[40px] ${
              selected === "Time Settings"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Time Settings
          </button> */}
          <button
            onClick={() => setSelected("City")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 w-[139px] h-[40px] ${
              selected === "City"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            City
          </button>
          <button
            onClick={() => setSelected("State")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 w-[139px] h-[40px] ${
              selected === "State"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            State
          </button>
          <button
            onClick={() => setSelected("Citizenship")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 w-[139px] h-[40px] ${
              selected === "Citizenship"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Citizenship
          </button>
          {/* <button
            onClick={() => setSelected("Name")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 w-[139px] h-[40px] ${
              selected === "Name"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Name
          </button> */}
          {/* <button
            onClick={() => setSelected("Phone No")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 w-[139px] h-[40px] ${
              selected === "Phone No"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Phone No
          </button> */}
          <button
            onClick={() => setSelected("Invoice Number")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 h-[40px] ${
              selected === "Invoice Number"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Invoice Number
          </button>
          <button
            onClick={() => setSelected("Department")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 w-[139px] h-[40px] ${
              selected === "Department"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Department
          </button>
          <button
            onClick={() => setSelected("Company Name")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 w-full h-[40px] ${
              selected === "Company Name"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Company Name
          </button>
          <button
            onClick={() => setSelected("Receipt Number")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 w-full h-[40px] ${
              selected === "Receipt Number"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Receipt Number
          </button>
          <button
            onClick={() => setSelected("Refund Voucher")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 w-full h-[40px] ${
              selected === "Refund Voucher"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Refund Voucher
          </button>
          <button
            onClick={() => setSelected("Logout time")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 w-full h-[40px] ${
              selected === "Logout time"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            Logout time
          </button>
          <button
            onClick={() => setSelected("RESTAURANT Service")}
            className={`border-2 rounded-l-full rounded-r-full text-[10px] sm:text-[15px] lg:text-[17.3px] pl-3 pr-3 w-full h-[40px] ${
              selected === "RESTAURANT Service"
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            RESTAURANT Service
          </button>
        </div>
      </div>

      {selected === "Room Type" && <RoomType />}
      {selected === "Complementary" && <Complementary />}
      {selected === "Payment Status" && <PaymentStatus />}
      {selected === "Payment Method" && <PaymentMethod />}
      {selected === "Room Number" && <RoomNumber />}
      {selected === "Booking Type" && <BookingType />}
      {selected === "Tax" && <Tax />}
      {selected === "Booking ID" && <BookingID />}
      {selected === "Blinking Time In Mins" && <BlinkingTime />}
      {selected === "No. of Persons" && <NoOfPersons />}
      {selected === "Room Status" && <RoomStatus />}
      {/* {selected === 'Commission %' && <Commission />} */}
      {selected === "Services" && <Services />}
      {selected === "ID Proof" && <IDProof />}
      {selected === "Visiting Purpose" && <VisitingPurpose />}
      {selected === "Time Settings" && <TimeSettings />}
      {selected === "City" && <City />}
      {selected === "State" && <State />}
      {selected === "Citizenship" && <Citizenship />}
      {selected === "Guest Photo" && <GuestPhoto />}
      {/* {selected === "Name" && <Name />} */}
      {/* {selected === "Phone No" && <PhoneNo />} */}
      {selected === "Reference" && <Reference />}
      {selected === "Invoice Number" && <Invoice />}
      {selected === "Department" && <Department />}
      {selected === "Company Name" && <Company />}
      {selected === "Receipt Number" && <ReceiptNumber />}
      {selected === "Refund Voucher" && <Refundvoucher />}
      {selected === "Logout time" && <Logouttime />}
      {selected === "RESTAURANT Service" && <HotelName />}
    </>
  );
};

export default RoomFacilities;
