import { CgAdd } from "react-icons/cg";
import React from "react";

import { useNavigate } from "react-router-dom";
import { MdEdit, MdDelete } from "react-icons/md";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchreservation,
  postreservation,
  deletereservation,
  updatereservation,
} from "../../redux/reducers/reservationReducers";
import { useLocation } from "react-router-dom";
import "./ReservationList.css";
import { setSelectedDate } from "../../redux/reducers/dashboardSlice";
import { getPermissions } from "../../utils/permissions";
import { fetchCheckOutCompleteData } from "../../redux/reducers/checkOutDataFetcher";
import { PERSON_STATUS } from "../../utils/constants";
function ReservationList() {
  const navigate = useNavigate();
  const { reservationPermissions } = getPermissions();
  const onEdit = (reservationItem) => {
    if (reservationPermissions.editPermission) {
      navigate("/reservationupdate", { state: reservationItem?.id });
    } else {
      alert(
        "Your current role doesn't have permission to edit the reservation details!"
      );
    }
  };
  const reservationli = [
    {
      companyn: "Treebo ",
      guestn: "Admin ",
      booking: "ABC123 ",
      phone: "9212324578 ",
      refrence: "Instagram ",
      remark: "No ",
      type: "Multiple Days   ",
    },
    {
      companyn: "Treebo ",
      guestn: "Admin ",
      booking: "ABC123 ",
      phone: "9212324578",
      refrence: "Instagram ",
      remark: "No ",
      type: "Multiple Days   ",
      reservationno: "101 ",
      roomty: "AC ",
      chin: "12:00:25 ",
      chou: "11:00:58",
      ecpp: "EP ",
      nr: "1 ",
      np: "10 ",
      ch: "0 ",
      payment: "Online ",
      Gross: "4200   ",
      Advance: "1100   ",
      mode: "Cash   ",
      balance: "2200   ",
    },
    {
      companyn: "Treebo ",
      guestn: "Admin ",
      booking: "ABC123 ",
      phone: "9212324578",
      refrence: "Instagram ",
      remark: "No ",
      type: "Multiple Days   ",
    },
    {
      companyn: "Treebo ",
      guestn: "Admin ",
      booking: "ABC123 ",
      phone: "9212324578",
      refrence: "Instagram ",
      remark: "No ",
      type: "Multiple Days   ",
    },
    {
      companyn: "Treebo ",
      guestn: "Admin ",
      booking: "ABC123 ",
      phone: "9212324578",
      refrence: "Instagram ",
      remark: "No ",
      type: "Multiple Days   ",
    },
    {
      companyn: "Treebo ",
      guestn: "Admin ",
      booking: "ABC123 ",
      phone: "9212324578",
      refrence: "Instagram ",
      remark: "No ",
      type: "Multiple Days   ",
    },
    {
      companyn: "Treebo ",
      guestn: "Admin ",
      booking: "ABC123 ",
      phone: "9212324578",
      refrence: "Instagram ",
      remark: "No ",
      type: "Multiple Days   ",
    },
    {
      companyn: "Treebo ",
      guestn: "Admin ",
      booking: "ABC123 ",
      phone: "9212324578",
      refrence: "Instagram ",
      remark: "No ",
      type: "Multiple Days   ",
    },
    {
      companyn: "Treebo ",
      guestn: "Admin ",
      booking: "ABC123 ",
      phone: "9212324578",
      refrence: "Instagram ",
      remark: "No ",
      type: "Multiple Days   ",
    },
    {
      companyn: "Treebo ",
      guestn: "Admin ",
      booking: "ABC123 ",
      phone: "9212324578",
      refrence: "Instagram ",
      remark: "No ",
      type: "Multiple Days   ",
    },
  ];
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchreservation());
  }, []);

  const { fetchreservationData } = useSelector(
    (states) => states.rootReducer.reservationReducer.fetchData
  );
  const { reservationDataDeleteMode } = useSelector(
    (state) => state.rootReducer.reservationReducer.deleteData
  );

  useEffect(() => {
    dispatch(fetchreservation());
  }, [reservationDataDeleteMode]);

  const getReservationType = (status) => {
    switch (status) {
      case PERSON_STATUS.RESERVED_ROOMS:
      case PERSON_STATUS.RESERVED:
      case PERSON_STATUS.NO_SHOW: {
        return "Reservation";
      }
      case PERSON_STATUS.CHECKED_OUT:
      case PERSON_STATUS.NOT_READY: {
        return "Checkout";
      }
      default: {
        return "Checkin";
      }
    }
  };

  const onDelete = (reservation) => {
    if (reservationPermissions.deletePermission) {
      if (getReservationType(reservation.reservationStatus) !== "Reservation") {
        const value = getReservationType(reservation.reservationStatus);
        alert(
          `The details already exists in ${value}, rollback the details from ${value} to delete here!`
        );
      } else {
        const result = confirm(
          `Do you want to move ${reservation.guestName} to trash?`
        );
        if (result) {
          dispatch(deletereservation(reservation.id));
        }
      }
    } else {
      alert(
        "Your current role doesn't have permission to edit the reservation details!"
      );
    }
  };

  const onAddReservation = () => {
    navigate("/reservation");
  };

  const [company, setCompany] = useState("");
  const [guest, setGuest] = useState("");
  const [booking, setBooking] = useState("");
  const [phone, setPhone] = useState("");
  const [refrence, setRefrence] = useState("");
  const [remark, setRemark] = useState("");
  const [bookingType, setBookingType] = useState("");
  const [checkin, setCheckIn] = useState("");
  const [reservationR, setReservationR] = useState("");
  const [roomType, setRoomType] = useState("");
  const [complementary, setComplementary] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");
  const [nights, setNights] = useState("");

  const [room, setRoom] = useState("");
  const [persons, setPersons] = useState("");

  const [child, setChild] = useState("");
  const [payment, setPayment] = useState("");
  const [grossAmount, setGrossAmount] = useState("");
  const [advance, setAdvance] = useState("");
  const [paymentType, setPaymentType] = useState("");
  const [balance, setBalance] = useState("");
  const todayDateInFormat = new Date();
  const [dateFilter, setDateFilter] = useState(
    todayDateInFormat.toISOString().split("T")[0]
  );
  const [filteredData, setFilteredData] = useState("");

  const padZeroToStart = (n) => {
    const paddedNumber = n.toString().padStart(2, "0");
    return paddedNumber;
  };

  const onSave = (e) => {
    e.preventDefault();
    alert("saving progress ");

    //const formData   =new FormData   ();
    //console.log ("Original information ",refrence ,"form   ",formData   )
    const reservation = {
      companyName: company,
      guestName: guest,
      reference: refrence,
      bookingId: booking,
      phone: phone,
      refrence: refrence,
      remark: remark,
      bookingType: bookingType,
      roomType: roomType,
      complementary: complementary,

      noOfRooms: room,
      noOfNights: nights,
      noOfPersons: persons,
      child: child,
      grossAmount: grossAmount,
      advanceAmount: advance,
      balance: balance,
      reservationR: reservationR,
    };
    dispatch(postreservation(reservation));
  };

  const changeDateFilter = (event) => {
    const value = event.target.value;
    setDateFilter(value);
  };

  useEffect(() => {
    if (fetchreservationData && dateFilter !== "") {
      const filteredData = Array.isArray(fetchreservationData) && fetchreservationData?.filter((item) => {
        const checki = item.checkIn;
        // const checkiUp =
        //   checki &&
        //   `${padZeroToStart(checki[3])}:${padZeroToStart(
        //     checki[4]
        //   )} `;
        let checkInDate;
        if (checki && checki.includes(" ")) {
          checkInDate = checki.split(" ")[0];
        } else {
          checkInDate = checki.split("T")[0];
        }
        return checkInDate === dateFilter;
      });
      setFilteredData(filteredData);
    } else {
      if (fetchreservationData) {
        setFilteredData(fetchreservationData);
      } else {
        setFilteredData([]);
      }
    }
  }, [fetchreservationData, dateFilter]);

  return (
    <div className="w-[80%] 3xl:w-[37%] bg-[#252525] h-fit">
      <div className="p-2 text-white">
        <div className="sm:flex justify-between items-center">
          <p className="mb-3">
            <input
              className="ml-2 border-4 text-black p-2 text-xs rounded-sm"
              type="date"
              value={dateFilter}
              onChange={(e) => changeDateFilter(e)}
            />
          </p>
          <p className="text-white text-center  lg:text-[31px]  font-semibold   py-2  sm:text-[24px] text-[19px]   ">
            Booking{" "}
            <span className="text-[#F5002F]  lg:text-[31px]   font-bold  sm:text-[24px] text-[19px]   ">
              List
            </span>
          </p>
          <div></div>
          {/* <button
            className="py-3 px-2  rounded bg-[#05B4D4D6] flex items-center mx-2"
            onClick={onAddReservation}
          >
            <CgAdd className="mr-1" /> Add Reservation{" "}
          </button> */}
        </div>
        {/* <p className   ="text-[31px] font-semibold text-center mt-3   ">  
          Fix Tariff <span   className   ="text-red-500">List   </span   >
        </p >  */}
      </div>
      <div className="p-4 w-full flex flex-col gap-4 items-center">
        <div className="w-full  overflow-x-auto">
          {filteredData && filteredData.length !== 0 ? (
            <div>
              <div className="w-fit div-rl bg-[#1E2D2B] text-white rounded-full flex items-center justify-between gap-4 px-1 py-1 sm:py-3 shadow-md">
                <div className=" flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-4 w-[70px] mr-2">
                  <input type="checkbox" />
                  <span className="text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                    SL{" "}
                  </span>
                </div>
                <div className="w-[100px] shrink-0 text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Company Name{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Guest Name{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Booking ID{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Phone{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Reference{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Remark{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Booking Type{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Room Type{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Room Numbers{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]   ">
                  Check-In Date{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]   ">
                  Check-In Time{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]   ">
                  Check-Out Date{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]   ">
                  Check-Out Time{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px] pl-2   ">
                  EP/CP Plan{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  No.of Rooms{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  No.of Nights{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  No.of Persons{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Childs{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Payment Status{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Room Charges{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Tax %{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Gross Amount{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Advance Amount{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]   ">
                  Pay Mode{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Balance{" "}
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Reservation Status
                </div>
                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Done by
                </div>
                {(reservationPermissions.editPermission ||
                  reservationPermissions.deletePermission) && (
                  <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                    Action{" "}
                  </div>
                )}
              </div>
              <div className="w-fit bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[430px] overflow-y-auto">
                {filteredData &&
                  Array.isArray(filteredData) &&
                  filteredData.map((reservation, index) => {
                    const dateFormatter = (dateStr) => {
                      const [year, month, day] = dateStr.split("-");
                      return `${day}-${month}-${year}`;
                    };
                    const checki = reservation.checkIn;
                    // const checkiUp =
                    //   checki &&
                    //   `${padZeroToStart(checki[3])}:${padZeroToStart(
                    //     checki[4]
                    //   )} `;
                    let checkiUp;
                    let checkInDate;
                    if (checki && checki.includes(" ")) {
                      checkInDate = dateFormatter(checki.split(" ")[0]);
                      checkiUp = checki.split(" ")[1];
                    } else {
                      checkInDate = dateFormatter(checki.split("T")[0]);
                      checkiUp = checki.split("T")[1];
                    }
                    const checko = reservation.checkOut;
                    // const checkoUp =
                    //   checki &&
                    //   `${padZeroToStart(checko[3])}:${padZeroToStart(
                    //     checko[4]
                    //   )} `;
                    let checkoUp;
                    let checkOutDate;
                    if (checko && checko.includes(" ")) {
                      checkOutDate = dateFormatter(checko.split(" ")[0]);
                      checkoUp = checko.split(" ")[1];
                    } else {
                      checkOutDate = dateFormatter(checko.split("T")[0]);
                      checkoUp = checko.split("T")[1];
                    }
                    // const checkInDate = reservation.checkIn
                    //   ? `${padZeroToStart(
                    //       reservation.checkIn[2]
                    //     )}-${padZeroToStart(
                    //       reservation.checkIn[1]
                    //     )}-${padZeroToStart(reservation.checkIn[0])}`
                    //   : "";
                    // const checkOutDate = reservation.checkOut
                    //   ? `${padZeroToStart(
                    //       reservation.checkOut[2]
                    //     )}-${padZeroToStart(
                    //       reservation.checkOut[1]
                    //     )}-${padZeroToStart(reservation.checkOut[0])}`
                    //   : "";
                    return (
                      <div
                        key={reservation.id}
                        className="div-rl flex items-center gap-4 justify-between px-1 py-5 border-b last:border-b-0 hover:bg-gray-100 transition"
                      >
                        <div className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-4 w-[70px] mr-2">
                          <input type="checkbox" />
                          <span className="lg:text-[13.7px]">{index + 1}</span>
                        </div>
                        <div className="w-[100px] text-center text-[13.7px] font-medium">
                          {reservation.companyName}
                        </div>
                        <div className="w-[100px] text-center text-[13.7px] font-medium">
                          {reservation.guestName}
                        </div>
                        <div className="w-[100px] text-center text-[13.7px] font-medium ">
                          {reservation.bookingId}
                        </div>
                        <div className="w-[100px] text-end text-[13.7px] font-medium ">
                          {reservation.phone}
                        </div>
                        <div className="w-[100px] text-center text-[13.7px] font-medium   ">
                          {reservation.reference}
                        </div>
                        <div className="w-[100px] text-[13.7px] font-medium   ">
                          {reservation.remark}
                        </div>
                        <div className="w-[100px] text-center text-[13.7px] font-medium">
                          {reservation.bookingType}
                        </div>
                        <div className="w-[100px] text-end text-[13.7px] font-medium   ">
                          {reservation.roomType}
                        </div>
                        <div className="w-[100px] text-center text-[13.7px] font-medium   ">
                          {reservation.reservationRoomNos.join(",")}
                        </div>

                        <div className="w-[100px] text-end text-[13.7px] font-medium   ">
                          {checkInDate}{" "}
                        </div>
                        <div className="w-[100px] text-end text-[13.7px] font-medium   ">
                          {checkiUp}{" "}
                        </div>
                        <div className="w-[100px] text-end text-[13.7px] font-medium ">
                          {checkOutDate}
                        </div>
                        <div className="w-[100px] text-end text-[13.7px] font-medium ">
                          {checkoUp}
                        </div>
                        <div className="w-[100px] text-center text-[13.7px] font-medium   ">
                          {reservation.complementary}
                        </div>
                        <div className="w-[100px] text-center text-[13.7px] font-medium">
                          {reservation.noOfRooms}
                        </div>
                        <div className="w-[100px] text-center text-[13.7px] font-medium">
                          {reservation.noOfNights}
                        </div>
                        <div className="w-[100px] text-center text-[13.7px] font-medium">
                          {reservation.noOfPersons}
                        </div>
                        <div className="w-[100px] text-center text-[13.7px] font-medium">
                          {reservation.child}
                        </div>
                        <div className="w-[100px] text-center text-[13.7px] font-medium">
                          {reservation.paymentStatus}
                        </div>
                        <div className="w-[100px] text-center text-[13.7px] font-medium">
                          {reservation.roomCharges}
                        </div>
                        <div className="w-[100px] text-center text-[13.7px] font-medium">
                          {reservation.tax}
                        </div>
                        <div className="w-[100px] text-center text-[13.7px] font-medium">
                          {reservation.grossAmount}
                        </div>
                        <div className="w-[100px] text-center text-[13.7px] font-medium">
                          {reservation.advanceAmount}
                        </div>
                        <div className="w-[100px] text-center text-[13.7px] font-medium    ">
                          {reservation.paymentModes}
                        </div>
                        <div className="w-[100px] text-center text-[13.7px] font-medium   ">
                          {reservation.balance}
                        </div>
                        <div className="w-[100px] text-center text-[13.7px] font-medium   ">
                          {reservation.reservationStatus}
                        </div>
                        <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                          {reservation.loggedUserName}
                        </div>
                        <div className="w-[100px] flex gap-4 justify-evenly items-center">
                          {[PERSON_STATUS.RESERVED, PERSON_STATUS.RESERVED_ROOMS].includes(reservation.reservationStatus)  && reservationPermissions.editPermission && (
                            <MdEdit
                              className="text-[#1E2D2B] cursor-pointer"
                              size={16}
                              onClick={() => {
                                onEdit(reservation);
                              }}
                            />
                          )}
                          {reservationPermissions.deletePermission && (
                            <MdDelete
                              className="text-[#F5002F] cursor-pointer"
                              size={16}
                              onClick={() => {
                                onDelete(reservation);
                              }}
                            />
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          ) : (
            <div className="flex justify-center items-center bg-white h-[40vh] rounded-md">
              <p>No Reservation data is present on the selected date</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export default ReservationList;
