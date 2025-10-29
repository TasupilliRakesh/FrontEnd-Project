import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TiArrowSortedDown } from "react-icons/ti";
import { BsThreeDotsVertical } from "react-icons/bs";
import { IoClose } from "react-icons/io5";
import { IoMdAddCircleOutline } from "react-icons/io";
import { IoKeyOutline } from "react-icons/io5";
import { fetchRoomNoAndStatus } from "../../redux/reducers/allRoomStatusSlice";
import "./Timeline.css";
import { useNavigate } from "react-router-dom";
import { getPermissions } from "../../utils/permissions";

// const rooms = [
//   {
//     id: 1,
//     name: "101",
//     type: "checkIn",
//     bookings: [
//       {
//         guest: "Ms.Keerthana",
//         start: "2025-04-06",
//         end: "2025-04-09",
//         type: "checkIn",
//       },
//       {
//         guest: "Mr.Rakesh",
//         start: "2025-04-11",
//         end: "2025-04-12",
//         type: "checkOut",
//       },
//     ],
//   },
//   {
//     id: 2,
//     name: "102",
//     type: "checkOut",
//     bookings: [
//       {
//         guest: "Mrs.Kalyani",
//         start: "2025-04-07",
//         end: "2025-04-09",
//         type: "reserved",
//       },
//     ],
//   },
//   {
//     id: 3,
//     name: "103",
//     type: "reserved",
//     bookings: [
//       {
//         guest: "Mr.Vikram",
//         start: "2025-04-06",
//         end: "2025-04-07",
//         type: "checkOut",
//       },
//       {
//         guest: "Mrs.Sneha",
//         start: "2025-04-09",
//         end: "2025-04-10",
//         type: "checkIn",
//       },
//     ],
//   },
//   { id: 4, name: "104", type: "checkout", bookings: [] },
//   {
//     id: 5,
//     name: "105",
//     type: "reserved",
//     bookings: [
//       {
//         guest: "Mr.Ajay",
//         start: "2025-04-08",
//         end: "2025-04-11",
//         type: "reserved",
//       },
//     ],
//   },
//   {
//     id: 6,
//     name: "106",
//     type: "checkOut",
//     bookings: [
//       {
//         guest: "Mrs.Priya",
//         start: "2025-04-06",
//         end: "2025-04-08",
//         type: "checkOut",
//       },
//     ],
//   },
//   {
//     id: 7,
//     name: "107",
//     type: "reserved",
//     bookings: [
//       {
//         guest: "Mr.Ravi",
//         start: "2025-04-10",
//         end: "2025-04-12",
//         type: "checkIn",
//       },
//     ],
//   },
//   {
//     id: 8,
//     name: "108",
//     type: "checkIn",
//     bookings: [
//       {
//         guest: "Mrs.Sharanya",
//         start: "2025-04-07",
//         end: "2025-04-08",
//         type: "reserved",
//       },
//     ],
//   },
//   { id: 9, name: "109", type: "checkIn", bookings: [] },
//   {
//     id: 10,
//     name: "110",
//     type: "checkOut",
//     bookings: [
//       {
//         guest: "Mr.Rohan",
//         start: "2025-04-09",
//         end: "2025-04-10",
//         type: "checkOut",
//       },
//     ],
//   },
//   {
//     id: 11,
//     name: "201",
//     type: "reserved",
//     bookings: [
//       {
//         guest: "Mrs.Anjali",
//         start: "2025-04-06",
//         end: "2025-04-09",
//         type: "checkIn",
//       },
//     ],
//   },
//   {
//     id: 12,
//     name: "202",
//     type: "reserved",
//     bookings: [
//       {
//         guest: "Mr.Manoj",
//         start: "2025-04-11",
//         end: "2025-04-13",
//         type: "checkIn",
//       },
//     ],
//   },
//   {
//     id: 13,
//     name: "203",
//     type: "checkout",
//     bookings: [
//       {
//         guest: "Mrs.Radha",
//         start: "2025-04-07",
//         end: "2025-04-09",
//         type: "reserved",
//       },
//     ],
//   },
//   { id: 14, name: "204", type: "checkIn", bookings: [] },
//   {
//     id: 15,
//     name: "205",
//     type: "reserved",
//     bookings: [
//       {
//         guest: "Mr.Kiran",
//         start: "2025-04-08",
//         end: "2025-04-09",
//         type: "checkIn",
//       },
//     ],
//   },
//   {
//     id: 16,
//     name: "206",
//     type: "reserved",
//     bookings: [
//       {
//         guest: "Mrs.Swati",
//         start: "2025-04-09",
//         end: "2025-04-10",
//         type: "checkIn",
//       },
//     ],
//   },
//   {
//     id: 17,
//     name: "207",
//     type: "checkOut",
//     bookings: [
//       {
//         guest: "Mr.Vijay",
//         start: "2025-04-10",
//         end: "2025-04-11",
//         type: "reserved",
//       },
//     ],
//   },
//   { id: 18, type: "reserved", name: "208", bookings: [] },
//   {
//     id: 19,
//     name: "209",
//     type: "checkIn",
//     bookings: [
//       {
//         guest: "Mrs.Ritika",
//         start: "2025-04-07",
//         end: "2025-04-08",
//         type: "checkOut",
//       },
//       {
//         guest: "Mr.Anand",
//         start: "2025-04-10",
//         end: "2025-04-11",
//         type: "reserved",
//       },
//     ],
//   },
//   {
//     id: 20,
//     name: "210",
//     type: "checkOut",
//     bookings: [
//       {
//         guest: "Mr.Muneeb",
//         start: "2025-04-11",
//         end: "2025-04-13",
//         type: "reserved",
//       },
//     ],
//   },
//   // Start
// ];

// const dates = [
//   "2025-04-06",
//   "2025-04-07",
//   "2025-04-08",
//   "2025-04-09",
//   "2025-04-10",
//   "2025-04-11",
//   "2025-04-12",
// ];

const getColor = (guest) => {
  const colors = {
    "Mrs.Keerthana": "#e53935",
    "Mrs.Kalyani": "#1e88e5",
  };
  return colors[guest] || "#8e24aa";
};

const formatDateLocal = (date) => {
  const pad = (n) => n.toString().padStart(2, "0");

  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());

  return `${year}-${month}-${day}`;
};

const Timeline = (props) => {
  const { timelineHeight } = props;
  const { selectedDate, noOfDays } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );

  const [showDetailsBar, setShowDetailsBar] = useState(false);
  // const noOfDays = 7;
  const [headingsLength, setHeadingsLength] = useState("98px");
  const { roomNoAndStatusData: rooms, roomNoAndStatusFetchStatus } =
    useSelector((state) => state.rootReducer.allRoomStatusAndSliceReducer);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchRoomNoAndStatus());
  }, [dispatch]);

  useEffect(() => {
    const updateHeadingLength = () => {
      if (window.innerWidth < 768) {
        setHeadingsLength("120px");
      } else if (window.innerWidth < 1024) {
        setHeadingsLength("140px");
      } else {
        setHeadingsLength("150px");
      }
    };

    updateHeadingLength();
    window.addEventListener("resize", updateHeadingLength);

    return () => window.removeEventListener("resize", updateHeadingLength); // Clean up on unmount
  }, []);
  const getWeekDays = (dateStr) => {
    const selectedDate = new Date(dateStr);
    const dayIndex = selectedDate.getDay();
    const weekDays = [];
    for (let i = 0; i < noOfDays; i++) {
      const date = new Date(selectedDate);
      date.setDate(selectedDate.getDate() - dayIndex + i);
      weekDays.push(formatDateLocal(date));
    }
    return weekDays;
  };
  const dates = getWeekDays(selectedDate);
  const getGridColumn = (date) => {
    const baseDate = new Date(dates[0]);
    const diff = (new Date(date) - baseDate) / (1000 * 60 * 60 * 24);
    return diff + 2;
  };
  const colorPallete = {
    checkIn: "bg-gradient-to-b from-[#970202] to-[#E70101]",
    checkOut: "bg-gradient-to-b from-[#313131] to-[#838283]",
    reserved: "bg-gradient-to-b from-[#002D61] to-[#32ABF8]",
  };
  const navigate = useNavigate();
  const { reservationPermissions } = getPermissions();
  const onClickNewBooking = () => {
    if (reservationPermissions.addPermission) {
      navigate("/reservation");
    } else {
      alert(
        "Your current role doesn't have permission to create a new booking!"
      );
    }
  };

  return (
    <>
      <div
        className="rb-timeline-container text-xs md:text-sm overflow-x-auto flex flex-col bg-[#1E2D2B] relative border-[#999999] border-r-2 border-b-2"
        style={{ height: timelineHeight }}
      >
        {showDetailsBar && (
          <div className="rounded-md overflow-auto border-2 border-black w-[40%] fixed right-0 top-[10%] p-3 bg-white shadow-2xl z-10">
            <div className="h-[80vh] overflow-auto">
              <div className="flex justify-between mb-3">
                <h1 className="font-bold text-xl">Mr.Trebo</h1>
                <div className="flex">
                  <button className="mr-3">
                    <BsThreeDotsVertical className="text-lg" />
                  </button>
                  <button onClick={() => setShowDetailsBar(false)}>
                    <IoClose className="text-lg" />
                  </button>
                </div>
              </div>

              <div className="flex">
                <button className="border rounded-xl border-black px-4 py-1 mr-2">
                  Arriving
                </button>
                <button className="border rounded-xl border-black px-4 py-1">
                  9:30
                </button>
              </div>
              <hr className="border-[#B3B3B3] border my-3" />
              <div>
                <h1 className="text-lg mb-3 font-[600]">
                  Reservation 1 Details
                </h1>
                <p>Number of Guests</p>
                <span>1</span>
              </div>
              <hr className="border-[#B3B3B3] border my-3" />
              <div>
                <h1 className="text-lg mb-3 font-[600]">Booking Details</h1>
                <div className="flex gap-5 mb-3">
                  <div>
                    <p>Check-In</p>
                    <h1 className="text-[16px]">Tue, 12 Apr 2025</h1>
                  </div>
                  <div>
                    <p>Check-In</p>
                    <h1 className="text-[16px]">Tue, 12 Apr 2025</h1>
                  </div>
                </div>
                <div className="flex gap-5">
                  <div>
                    <p>Booking Duration</p>
                    <h1 className="text-[16px]">7 Nights</h1>
                  </div>
                  <div>
                    <p>Number of Rooms</p>
                    <h1 className="text-[16px]">1</h1>
                  </div>
                </div>
                <div className="mt-4">
                  <h1 className="text-lg font-[500]">Booking Details</h1>
                  <p className="text-[16px] font-[100]">
                    B2B | Large Corporate | B2B-32258704481187
                  </p>
                </div>
                <div className="mt-4">
                  <h1 className="text-lg font-semibold">Corporate Name</h1>
                  <p className="text-[16px]">
                    Ruptub Solutions Pvt. Ltd (Treebo)
                  </p>
                </div>
                <div className="my-4">
                  <h1 className="text-lg font-semibold">Owner Phone</h1>
                  <p>9322800123</p>
                </div>
                <div className="my-4">
                  <h1 className="text-lg font-semibold">Room Assigned</h1>
                  <p>Check in Pending</p>
                </div>
                <div className="my-4">
                  <h1 className="text-lg font-semibold">
                    Internal Remarks/Special Requests
                  </h1>
                  <p>N/A</p>
                </div>
                <div className="flex items-center justify-between my-2">
                  <h1 className="text-lg font-semibold">
                    Total Payable Balance
                  </h1>
                  <p className="text-[#31DA5C] text-lg">₹0.00</p>
                </div>
                <div className="flex">
                  <button className="text-[#31DA5C] mr-3 border p-3 border-[#31DA5C] rounded-md">
                    View Booking Details
                  </button>
                  <button className="p-3 text-white bg-[#31DA5C] rounded-md">
                    Check In
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        <div
          className="rb-timeline-header"
          style={{
            gridTemplateColumns: `${headingsLength}`,
          }}
        >
          <div className="relative rb-room-cell text-capitalize flex flex-col justify-center items-center">
            <div
              className="rb-frontdesk-bg w-full cursor-pointer"
              onClick={onClickNewBooking}
            >
              <IoMdAddCircleOutline className="text-[15px] mr-1" /> New Booking
            </div>
            <div className="absolute top-0 h-[107%] w-full bg-[#1E2D2B] z-[-1] border-y border-y-[#999999]"></div>
          </div>
          {/* <div className="rb-room-cell text-capitalize flex flex-col justify-center items-center">
            <div className="rb-frontdesk-bg">
              <IoMdAddCircleOutline className="text-[15px] mr-1" /> New Booking
            </div>
          </div> */}
        </div>
        {Array.isArray(rooms) &&
          rooms.map((room, index) => (
            <div
              className="rb-timeline-row flex-grow max-h-[45px]"
              style={{
                gridTemplateColumns: `${headingsLength}`,
              }}
              key={index}
            >
              <div className="rb-room-cell">
                <div
                  className="flex justify-between px-1 w-full rb-the-bg-img"
                  style={{ backgroundImage: `url(${room.statusImages?.[0]})` }}
                >
                  <div
                    className={`w-fit p-[2px] px-[4px] rounded-sm flex items-center`}
                  >
                    <span className=" text-[9px] sm:text-[12px] 2xl:text-[14px] mr-1">
                      {room.roomNumber}
                    </span>
                    {/* <IoKeyOutline /> */}
                  </div>
                  {/* <div className="bg-[#30B0C7] w-1 h-full flex flex-col justify-end">
                <div className="bg-[#F5002F] w-1 h-1 "></div>
              </div> */}
                  {/* <div className="flex flex-col justify-center items-center font-thin text-[8px] leading-[10px]">
                    <span>TREEBO</span>
                    <span className="text-red-600">1645.00/CP</span>
                  </div> */}
                </div>
              </div>
            </div>
          ))}
      </div>
    </>
  );
};

export default Timeline;
