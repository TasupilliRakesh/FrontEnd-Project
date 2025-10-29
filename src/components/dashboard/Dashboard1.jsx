import React from "react";
import { useState, useEffect, useRef } from "react";
import { setSelectedDate } from "../../redux/reducers/dashboardSlice";
import { useDispatch, useSelector } from "react-redux";
import vacant1 from "../../assets/vacant1.png";
import occupied1 from "../../assets/occupied1.png";
import Reserved1 from "../../assets/Reserved1.png";
import OutOfOrder1 from "../../assets/OutOfOrder1.png";
import profile from "../../assets/profile.png";
import { FaCalendarAlt } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import Sidebar from "../sidebar/Sidebar";
// import { FaChevronLeft, FaChevronDown } from 'react-icons/fa';
// import { FaUser } from "react-icons/fa";
// import { MdOutlineDashboard } from "react-icons/md";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const Dashboard1 = () => {
  const dispatch = useDispatch();
  const [time, setTime] = useState(new Date());
  const { selectedDate } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  //   const [selectedDate, setSelectedDate] = useState(new Date());
  const datePickerRef = useRef(null);
  // const [showOptions, setShowOptions] = useState(false);
  // const [showOptions1, setShowOptions1] = useState(false);
  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);
  const formatTime = (unit) => String(unit).padStart(2, "0");
  const formatDate = (date) =>
    date.toLocaleDateString("en-IN", {
      month: "long",
      day: "2-digit",
      year: "numeric",
    });

  const setupNewDate = (date) => {
    dispatch(setSelectedDate(date));
  };

  const handleToday = () => setupNewDate(new Date());

  const handlePrev = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 1);
    setupNewDate(newDate);
  };

  const handleNext = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 1);
    setupNewDate(newDate);
  };
  return (
    <div className="">
      <div className="flex pt-3 sm:pt-3 pb-1 sm:pb-3 border-none bg-[#1E2D2B]">
        <div className="sm:hidden flex justify-center items-center">
          <GiHamburgerMenu className="text-white h-fit w-[21px]" />
        </div>
        <div className="ml-3 w-fit m-auto">
          <h1 className="text-[13px] sm:text-[17.7px] lg:text-[18px] text-white">
            HOTEL
          </h1>
          <h1 className="font-extrabold text-[13px] sm:text-[17.7px] lg:text-[18px] text-red-500 w-[129px] sm:w-[175px]">
            MARINA GRAND
          </h1>
        </div>
        <div className="flex flex-wrap sm:gap-y-2 justify-between sm:justify-between w-full sm:w-[83%]">
          <div></div>
          
          <div className="flex gap-5 mr-2">
          <div className="ml-5 hidden sm:flex justify-center items-center">
            <div className="h-8 lg:h-10 w-[1px] bg-white"></div>
            <div className="pl-3 pr-3">
              <h1 className="text-white text-[11.9px] lg:text-[13px]">
                Vacant
              </h1>
              <div className="flex justify-center items-center gap-3">
              <button className="bg-white rounded-full pr-1 pb-1 pt-1 pl-1"><img src={vacant1} alt="" className="h-[16.5px]" /></button>
                <p className="text-white text-[13px]">3</p>
              </div>
            </div>
            <div className="h-8 lg:h-10 w-[1px] bg-white"></div>
            <div className="pl-3 pr-3">
              <h1 className="text-white text-[11.9px] lg:text-[13px]">
                Occupied
              </h1>
              <div className="flex justify-center items-center gap-3">
              <button className="bg-white rounded-full pr-1 pb-1 pt-1 pl-1"><img src={occupied1} alt="" className="h-[16.5px]" /></button>
                <p className="text-white text-[13px]">6</p>
              </div>
            </div>
            <div className="h-8 lg:h-10 w-[1px] bg-white"></div>
            <div className="pl-3 pr-3">
              <h1 className="text-white text-[11.9px] lg:text-[13px]">
                Reserved
              </h1>
              <div className="flex gap-3">
              <button className="bg-white rounded-full pr-1 pb-1 pt-1 pl-1"><img src={Reserved1} alt="" className="h-[16.5px]" /></button>
                <p className="text-white text-[13px]">8</p>
              </div>
            </div>
            <div className="h-8 lg:h-10 w-[1px] bg-white"></div>
            <div className="pl-3">
              <h1 className="text-white text-[11.9px] lg:text-[13px]">
                Out Of Order
              </h1>
              <div className="flex gap-3">
              <button className="bg-white rounded-full pr-1 pb-1 pt-1 pl-1"><img src={OutOfOrder1} alt="" className="h-[16.5px]" /></button>
                <p className="text-white">0</p>
              </div>
            </div>
          </div>
          <div className="flex gap-5">
          <div className="flex justify-center items-center">
            <button className="bg-[white] w-[99px] sm:w-[125px] lg:w-[151px] h-[27px] sm:h-[31px] lg:h-[33px] text-[13px] sm:text-[17px] lg:text-[19px] pt-1 pb-1 rounded-[3px]">{`${formatTime(
              time.getHours()
            )} : ${formatTime(time.getMinutes())} : ${formatTime(
              time.getSeconds()
            )}`}</button>
          </div>
          <div className="flex justify-center sm:ml-0 items-center">
            <img src={profile} alt="" />
          </div>
          </div>
          </div>
        </div>
      </div>
      <div className="h-fit bg-[#1E2D2B] pb-1 sm:hidden flex justify-center items-center">
        <div className="h-9 w-[1px] bg-white"></div>
        <div className="pl-3 pr-3">
          <h1 className="text-white text-[11px]">Vacant</h1>
          <div className="flex gap-3">
          <button className="bg-white rounded-full pr-1 pb-1 pt-1 pl-1"><img src={vacant1} alt="" className="h-[16.5px]" /></button>
            <p className="text-white">3</p>
          </div>
        </div>
        <div className="h-9 w-[1px] bg-white"></div>
        <div className="pl-3 pr-3">
          <h1 className="text-white text-[11px]">Occupied</h1>
          <div className="flex gap-3">
          <button className="bg-white rounded-full pr-1 pb-1 pt-1 pl-1"><img src={occupied1} alt="" className="h-[16.5px]" /></button>
            <p className="text-white">6</p>
          </div>
        </div>
        <div className="h-9 w-[1px] bg-white"></div>
        <div className="pl-3 pr-3">
          <h1 className="text-white text-[11px]">Reserved</h1>
          <div className="flex gap-3">
          <button className="bg-white rounded-full pr-1 pb-1 pt-1 pl-1"><img src={Reserved1} alt="" className="h-[16.5px]" /></button>
            <p className="text-white">8</p>
          </div>
        </div>
        <div className="h-9 w-[1px] bg-white"></div>
        <div className="pl-3">
          <h1 className="text-white text-[11px]">Out Of Order</h1>
          <div className="flex gap-3">
          <button className="bg-white rounded-full pr-1 pb-1 pt-1 pl-1"><img src={OutOfOrder1} alt="" className="h-[16.5px]" /></button>
            <p className="text-white">0</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard1;
