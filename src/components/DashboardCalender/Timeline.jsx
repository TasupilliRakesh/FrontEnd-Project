import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TiArrowSortedDown } from "react-icons/ti";
import { BsThreeDotsVertical } from "react-icons/bs";
import { IoClose } from "react-icons/io5";
import { IoMdAddCircleOutline } from "react-icons/io";
import { IoKeyOutline } from "react-icons/io5";
import { fetchRoomNoAndStatus } from "../../redux/reducers/allRoomStatusSlice";
import { fetchTimelineData } from "../../redux/reducers/TimelineSlice";
import { fetchLatestBookingDetails } from "../../redux/reducers/latestBookingDetailsSlice";
import { fetchBookingType } from "../../redux/reducers/bookingIdTypeSlice";
import { fetchCompletedTimelineData } from "../../redux/reducers/completeTimelineDataSlice";
import { trashReservationByBookingId } from "../../redux/reducers/trashReservationSlice";
import { ImCross } from "react-icons/im";
import { getPermissions } from "../../utils/permissions";
import { fetchRoom } from "../../redux/reducers/RoomFacilitiesReducers/roomStatusReducer";
import "./Timeline.css";
import ROOM_AVAILABILITY_CONSTANTS, {
  ADVANCE_PAID_STATUS,
  PERSON_STATUS,
} from "../../utils/constants";
import { Link, useNavigate } from "react-router-dom";
import statusCodes from "../../utils/statusCodes";
import { updateroomAvailability } from "../../redux/reducers/roomAvailabilityReducer";
import {
  resetRollBackStatus,
  rollbackCheckIn,
} from "../../redux/reducers/rollBackFromCheckIn";
import { noShow, resetNoShowSlice } from "../../redux/reducers/noShow";
import { GiAzulFlake } from "react-icons/gi";
import { fetchAdvanceType } from "../../redux/reducers/advanceTypeSlice";
import { getRoleData } from "../../redux/reducers/assignRoleSlice";
import { getAuthData } from "../../utils/userData";
import { fetchCheckInDetailsByBookingId } from "../../redux/reducers/getCheckinDetails";
import {
  resetCheckOutRollBackStatus,
  rollbackCheckOut,
} from "../../redux/reducers/rollBackFromCheckOut";
import {
  deletereservation,
  resetReservationState,
} from "../../redux/reducers/reservationReducers";
import { MoonLoader } from "react-spinners";

function requiredFormatConverter(apiData) {
  const allBookings = [];
  const seenIds = new Set();
  for (const item of apiData) {
    for (const bookingDetails of item.bookings) {
      if (!seenIds.has(bookingDetails.bookingId)) {
        allBookings.push(bookingDetails);
      }
    }
  }
  // for (const date in apiData) {
  //   for (const bookingDetails of apiData[date].bookings) {
  //     if (!seenIds.has(bookingDetails.bookingId)) {
  //       allBookings.push(bookingDetails);
  //     }
  //   }
  // }
  const roomMap = new Map();
  allBookings.forEach((booking) => {
    booking.roomNumbers.forEach((room) => {
      if (!roomMap.has(room)) {
        roomMap.set(room, {
          id: parseInt(room),
          name: room,
          bookings: [],
        });
      }
      roomMap.get(room).bookings.push({
        guest: booking.guestName,
        start: booking.checkIn.split("T")[0],
        end: booking.checkOut.split("T")[0],
        type: booking.status,
      });
    });
  });
  const finalData = Array.from(roomMap.values());
  return finalData;
}

const formatDateLocal = (date) => {
  const pad = (n) => n.toString().padStart(2, "0");
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  return `${year}-${month}-${day}`;
};

export const permissionSetter = (assignRoleFetchData) => {
  const { role } = getAuthData();
  const defaultPermissions = {
    permissions: [
      {
        id: 21,
        moduleName: "reservation",
        addPermission: true,
        listPermission: true,
        editPermission: true,
        deletePermission: true,
        noShowPermission: true,
        cancelPermission: true,
        roomShiftPermission: true,
        updateMaintenance: true,
        setRoomStatus: true,
        rollBackCheckinToReservation: true,
      },
      {
        id: 22,
        moduleName: "checkin",
        addPermission: true,
        listPermission: true,
        editPermission: true,
        deletePermission: true,
        noShowPermission: false,
        cancelPermission: false,
        roomShiftPermission: false,
        updateMaintenance: false,
        setRoomStatus: false,
        rollBackCheckinToReservation: false,
      },
      {
        id: 23,
        moduleName: "checkout",
        addPermission: true,
        listPermission: true,
        editPermission: true,
        deletePermission: true,
        noShowPermission: false,
        cancelPermission: false,
        roomShiftPermission: false,
        updateMaintenance: false,
        setRoomStatus: false,
        rollBackCheckinToReservation: false,
      },
      {
        id: 24,
        moduleName: "additionalServices",
        addPermission: true,
        listPermission: true,
        editPermission: true,
        deletePermission: true,
        noShowPermission: false,
        cancelPermission: false,
        roomShiftPermission: false,
        updateMaintenance: false,
        setRoomStatus: false,
        rollBackCheckinToReservation: false,
      },
      {
        id: 25,
        moduleName: "restaurantServices",
        addPermission: true,
        listPermission: true,
        editPermission: true,
        deletePermission: true,
        noShowPermission: false,
        cancelPermission: false,
        roomShiftPermission: false,
        updateMaintenance: false,
        setRoomStatus: false,
        rollBackCheckinToReservation: false,
      },
      {
        id: 26,
        moduleName: "usersPage",
        addPermission: true,
        listPermission: true,
        editPermission: true,
        deletePermission: true,
        noShowPermission: false,
        cancelPermission: false,
        roomShiftPermission: false,
        updateMaintenance: false,
        setRoomStatus: false,
        rollBackCheckinToReservation: false,
      },
      {
        id: 27,
        moduleName: "advance",
        addPermission: true,
        listPermission: true,
        editPermission: true,
        deletePermission: true,
        noShowPermission: false,
        cancelPermission: false,
        roomShiftPermission: false,
        updateMaintenance: false,
        setRoomStatus: false,
        rollBackCheckinToReservation: false,
      },
      {
        id: 28,
        moduleName: "fixTariff",
        addPermission: true,
        listPermission: true,
        editPermission: true,
        deletePermission: true,
        noShowPermission: false,
        cancelPermission: false,
        roomShiftPermission: false,
        updateMaintenance: false,
        setRoomStatus: false,
        rollBackCheckinToReservation: false,
      },
      {
        id: 29,
        moduleName: "newCompany",
        addPermission: true,
        listPermission: true,
        editPermission: true,
        deletePermission: true,
        noShowPermission: false,
        cancelPermission: false,
        roomShiftPermission: false,
        updateMaintenance: false,
        setRoomStatus: false,
        rollBackCheckinToReservation: false,
      },
      {
        id: 30,
        moduleName: "other",
        addPermission: false,
        listPermission: false,
        editPermission: false,
        deletePermission: false,
        noShowPermission: false,
        cancelPermission: false,
        roomShiftPermission: true,
        updateMaintenance: true,
        setRoomStatus: true,
        rollBackCheckinToReservation: true,
      },
    ],
  };
  const assignRoleItem =
    Array.isArray(assignRoleFetchData) &&
    assignRoleFetchData?.find(
      (item) => item?.roleName?.toLowerCase() === role?.toLowerCase()
    );
  if (assignRoleItem) {
    sessionStorage.setItem(
      "permissions",
      JSON.stringify(assignRoleItem?.permissions)
    );
  } else {
    sessionStorage.setItem("permissions", JSON.stringify(defaultPermissions));
  }
};

const Timeline = (props) => {
  const { timelineHeight } = props;
  const { selectedDate, noOfDays, didClickToday } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  const { roomNoAndStatusData: rooms, roomNoAndStatusFetchStatus } =
    useSelector((state) => state.rootReducer.allRoomStatusAndSliceReducer);
  const { timelineData, timelineDataFetchStatus } = useSelector(
    (state) => state.rootReducer.timelineReducer
  );
  const {
    completeTimelineData: finalestData,
    completeTimelineDataFetchStatus,
  } = useSelector((state) => state.rootReducer.completeTimelineDataReducer);
  const { checkInDetailsData, checkInDetailsFetchStatus, checkInDetailsError } =
    useSelector((state) => state.rootReducer.getCheckInDetailsReducer);
  const { fetchBookingTypeData, bookingTypeDataFetchStatus } = useSelector(
    (state) => state.rootReducer.bookingTypeReducer.fetchData
  );
  const { assignRoleFetchData, assignRoleFetchStatus, assignRoleFetchError } =
    useSelector((state) => state.rootReducer.assignRoleReducer.fetchData);

  const {
    reservationPermissions,
    checkinPermissions,
    checkoutPermissions,
    newCompanyPermissions,
    fixTariffPermissions,
    additionalServicesPermissions,
    advancePermissions,
    otherPermissions,
  } = getPermissions();
  const {
    noShowPermission,
    deleteReservation,
    setRoomStatus,
    rollBackCheckinToReservation,
    updateMaintenance,
  } = otherPermissions;

  useEffect(() => {
    if (assignRoleFetchStatus === statusCodes.SUCCESS) {
      permissionSetter(assignRoleFetchData);
    }
  }, [assignRoleFetchStatus]);

  // const {
  //   latestBookingDetailsData: fetchBookingTypeData,
  //   latestBookingDetailsFetchStatus,
  // } = useSelector((state) => state.rootReducer.latestBookingDetailsReducer);
  const { trashReservationTrashStatus } = useSelector(
    (state) => state.rootReducer.trashReservationReducer
  );
  const [activeRoomBarNo, setActiveRoomBarNo] = useState(null);
  const dispatch = useDispatch();
  const [showDetailsBar, setShowDetailsBar] = useState(false);
  // const noOfDays = 7;
  const [headingsLength, setHeadingsLength] = useState("98px");
  const { roomAvailabilityDataPutMode } = useSelector(
    (state) => state.rootReducer.roomAvailabilityReducer.putData
  );
  const { checkInRollBackStatus, checkInRollBackError } = useSelector(
    (state) => state.rootReducer.rollbackFromCheckInReducer
  );

  const { checkOutRollBackStatus, checkOutRollBackError } = useSelector(
    (state) => state.rootReducer.rollbackFromCheckOutReducer
  );

  const { fetchAdvanceTypeData } = useSelector(
    (state) => state.rootReducer.advanceTypeReducer.fetchData
  );

  const { deletereservationData, reservationDataDeleteMode } = useSelector(
    (state) => state.rootReducer.reservationReducer.deleteData
  );

  const { noShowUpdationStatus } = useSelector(
    (state) => state.rootReducer.noShow
  );

  useEffect(() => {
    dispatch(getRoleData());
  }, [dispatch]);

  useEffect(() => {
    if (roomAvailabilityDataPutMode === statusCodes.SUCCESS) {
      dispatch(fetchCompletedTimelineData(dates));
    }
  }, [roomAvailabilityDataPutMode, dispatch]);

  useEffect(() => {
    if (checkInRollBackStatus === statusCodes.SUCCESS) {
      dispatch(fetchCompletedTimelineData(dates));
    } else if (checkInRollBackStatus === statusCodes.ERROR) {
      alert(checkInRollBackError);
    }
  }, [checkInRollBackStatus, dispatch]);

  useEffect(() => {
    if (reservationDataDeleteMode === statusCodes.SUCCESS) {
      alert("Reservation data has been trashed successfully!");
      dispatch(fetchCompletedTimelineData(dates));
    } else if (reservationDataDeleteMode === statusCodes.ERROR) {
      alert("Reservation data couldn't be trashed!");
    }
    return () => {
      dispatch(resetReservationState());
    };
  }, [reservationDataDeleteMode]);

  useEffect(() => {
    if (noShowUpdationStatus === statusCodes.SUCCESS) {
      alert("Booking successfully marked to no show!");
      dispatch(fetchCompletedTimelineData(dates));
      dispatch(resetNoShowSlice());
    } else if (noShowUpdationStatus === statusCodes.ERROR) {
      alert("Booking couldn't be marked as no show!");
      dispatch(resetNoShowSlice());
    }    
  }, [noShowUpdationStatus]);

  useEffect(() => {
    if (checkOutRollBackStatus === statusCodes.SUCCESS) {
      dispatch(fetchCompletedTimelineData(dates));
    } else if (checkOutRollBackStatus === statusCodes.ERROR) {
      alert(checkOutRollBackError);
    }
  }, [checkOutRollBackStatus, dispatch]);

  useEffect(() => {
    return () => {
      dispatch(resetCheckOutRollBackStatus());
      dispatch(resetRollBackStatus());
    };
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchAdvanceType());
  }, [dispatch]);

  // useEffect(() => {
  //   dispatch(fetchLatestBookingDetails("text123"));
  // }, [dispatch]);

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
    if (didClickToday) {
      const date = new Date(selectedDate);
      date.setDate(selectedDate.getDate() - 1);
      weekDays.push(formatDateLocal(date));
      for (let i = 0; i < noOfDays - 1; i++) {
        const date = new Date(selectedDate);
        date.setDate(selectedDate.getDate() + i);
        weekDays.push(formatDateLocal(date));
      }
      return weekDays;
    }
    for (let i = 0; i < noOfDays; i++) {
      const date = new Date(selectedDate);
      date.setDate(selectedDate.getDate() - dayIndex + i);
      weekDays.push(formatDateLocal(date));
    }
    return weekDays;
  };
  const dates = getWeekDays(selectedDate);

  useEffect(() => {
    // dispatch(fetchRoomNoAndStatus());
    // dispatch(fetchTimelineData("2025-05-25"));
    runAllReducers();
  }, [dispatch, selectedDate]);

  useEffect(() => {
    if (trashReservationTrashStatus === statusCodes.SUCCESS) {
      runAllReducers();
      setShowDetailsBar(false);
    }
  }, [trashReservationTrashStatus]);

  const runAllReducers = async () => {
    // const allPromises = [];
    // allPromises.push(dispatch(fetchRoomNoAndStatus()).unwrap());
    // for (const dateItem of dates) {
    //   allPromises.push(dispatch(fetchTimelineData(dateItem)).unwrap());
    // }
    // const data = await Promise.all(allPromises);
    // console.log("all data fetched", data);
    dispatch(fetchCompletedTimelineData(dates));
  };

  const getGridColumn = (date, time) => {
    const baseDate = new Date(`${dates[0]}T00:00:00`);
    let currentDate = new Date(`${date}T00:00:00`);
    if (time) {
      if (time.length > 5) {
        currentDate = new Date(`${date}T${time}`);
      } else {
        currentDate = new Date(`${date}T${time}:00`);
      }
    }

    const diff = Math.round((currentDate - baseDate) / (1000 * 60 * 60));
    // if (date === "2025-08-13") {
    //   console.log("ttr", diff, date, currentDate, baseDate);
    // }

    return diff + 2;
  };

  useEffect(() => {
    getData();
  }, [dispatch]);

  const getData = () => {
    dispatch(fetchRoom());
  };
  const { fetchData: fetchData9 } = useSelector(
    (states) => states.rootReducer.roomReducer
  );
  const { fetchRoomData, roomDataFetchMode } = fetchData9;

  const colorPallete = {
    "Checked-In": "bg-gradient-to-b from-[#970202] to-[#E70101]",
    CheckedOut: "bg-gradient-to-b from-[#313131] to-[#838283]",
    "RESERVED ROOMS": "bg-gradient-to-b from-[#002D61] to-[#32ABF8]",
  };

  // const getColorPallete = (color) => {
  //   switch (color) {
  //     case "RESERVED ROOMS":
  //     case "Reserved": {
  //       return "bg-gradient-to-b from-[#002D61] to-[#32ABF8]";
  //     }
  //     case "Checked Out":
  //     case "AVAILABLE":
  //     case "NOSHOW":
  //     case "NOT READY": {
  //       return "bg-gradient-to-b from-[#313131] to-[#838283]";
  //     }
  //     default: {
  //       return "bg-gradient-to-b from-[#970202] to-[#E70101]";
  //     }
  //   }
  // };
  const getColorPallete = (status) => {
    const getColorFromAPI = (statusName) => {
      if (!fetchRoomData || fetchRoomData.length === 0) {
        return "#9ca3af";
      }

      const matched = fetchRoomData.find(
        (item) =>
          item.roomStatus?.trim().toLowerCase() ===
          statusName?.trim().toLowerCase()
      );

      if (matched) {
        return matched.color || "#9ca3af";
      } else {
        return "#9ca3af";
      }
    };

    switch (status?.toUpperCase()?.trim()) {
      case "RESERVED ROOMS":
      case "RESERVED":
        return getColorFromAPI("RESERVED ROOMS");

      case "CHECKED OUT":
      case "NOSHOW":
      case "NOT READY":
      case "MAINTENANCE":
      case "BLOCK":
      case "AVAILABLE":
      case "CONTINUE AC":
      case "CONTINUE NON AC":
      case "CHECK IN AC":
      case "CHECK IN NON AC":
      case "DAYUSE AC":
      case "DAYUSE NON AC":
      case "EXP AC":
      case "EXP NON AC":
      case "IN PROGRESS AVAILABLE":
      case "IN PROGRESS NOT READY":
      case "ROOM SHIFT":
      case "NON AC ROOM":
      case "TESTING HELLO":
      case "NON":
        return getColorFromAPI(status);

      default:
        return "#9ca3af";
    }
  };

  const changeActiveBar = (roomNumber) => {
    if (activeRoomBarNo === roomNumber) {
      setActiveRoomBarNo(null);
    } else {
      setActiveRoomBarNo(roomNumber);
    }
  };

  const navigate = useNavigate();

  const onCheckIn = (todayBooking, roomNumber, e) => {
    e.preventDefault();
    // const { bookings } = bookingDetails;
    // const reservedBookingItem = bookings.find(
    //   (item) => item.type === "Reserved"
    // );
    // if (todayBooking) {
    //   navigate("/checkin", { state: todayBooking });
    // } else {
    //   alert("No reservations are available for selected room to check in!");
    // }
    if (checkinPermissions.addPermission) {
      navigate("/checkin", { state: roomNumber });
    } else {
      alert("Your current role doesn't have permission to do checkin!");
    }
  };

  const getReservationType = (status) => {
    switch (status) {
      case PERSON_STATUS.RESERVED_ROOMS:
      case PERSON_STATUS.RESERVED: {
        return ADVANCE_PAID_STATUS.RESERVATION;
      }
      case PERSON_STATUS.CHECKED_OUT:
      case PERSON_STATUS.NOT_READY: {
        return ADVANCE_PAID_STATUS.CHECK_OUT;
      }
      default: {
        return ADVANCE_PAID_STATUS.CHECK_IN;
      }
    }
  };

  const onAdvances = (todayBooking, e) => {
    e.preventDefault();
    // const { bookings } = bookingDetails;
    // const reservedBookingItem = bookings.find(
    //   (item) => item.type === "Reserved"
    // );
    if (todayBooking) {
      navigate("/advancepage", {
        state: {
          bookingId: todayBooking.bookingId,
          paidStatus: ADVANCE_PAID_STATUS.CHECK_IN,
        },
      });
    } else {
      alert("No reservations are available for selected room to advance!");
    }
  };

  const onAdvanceFromUserDetails = (todayBooking) => {
    if (advancePermissions.addPermission) {
      if (todayBooking) {
        navigate("/advancepage", {
          state: {
            bookingId: todayBooking.bookingId,
            paidStatus: getReservationType(todayBooking.reservationStatus),
          },
        });
      }
    } else {
      alert("Your current role doesn't have permission to add advances!");
    }
  };

  const onTariffChange = (e) => {
    if (fixTariffPermissions.addPermission) {
      e.preventDefault();
      //const { bookings } = bookingDetails;
      navigate("/fixtarrif");
    } else {
      alert("Your current role doesn't have permission to add tariffs!");
    }
  };

  const onShiftRoom = (e, roomNumber, bookingId) => {
    if (otherPermissions.roomShiftPermission) {
      e.preventDefault();
      navigate("/roomShift", { state: { roomNumber, bookingId } });
    } else {
      alert(`Your current role doesn't have permission to do room shift!`);
    }
  };

  const onAddServices = (todayBooking, e) => {
    e.preventDefault();
    // const { bookings } = bookingDetails;
    // const reservedBookingItem = bookings.find(
    //   (item) => item.type === "Reserved"
    // );
    if (additionalServicesPermissions.addPermission) {
      if (todayBooking) {
        navigate("/additionalservice", { state: todayBooking });
      } else {
        alert(
          "No reservations are available for selected room to add services!"
        );
      }
    } else {
      alert("Your current role doesn't have permission to add services!");
    }
  };

  const onMaintenance = () => {
    if (otherPermissions.updateMaintenance) {
      navigate("/updateroom");
    } else {
      alert("Your current role doesn't have permission to update maintenance!");
    }
  };

  const onCheckInUpdate = (bookingId) => {
    if (checkinPermissions.editPermission) {
      navigate("/checkinupdate1", { state: bookingId });
    } else {
      alert(
        "Your current role doesn't have permission to update checkin details!"
      );
    }
  };

  const onClickAvailable = (e, roomNumber) => {
    e.preventDefault();
    if (setRoomStatus) {
      const didConfirm = confirm(
        "Do you want to change the room status to available?"
      );
      if (didConfirm) {
        const postpaymentModeJSON = {
          roomStatus: ROOM_AVAILABILITY_CONSTANTS.AVAILABLE,
          roomNumber: Number(roomNumber),
        };
        dispatch(updateroomAvailability(postpaymentModeJSON));
      }
    } else {
      alert(
        "Your current role doesn't have permission to change the room status!"
      );
    }
  };
  const onClickNotReady = (e, roomNumber) => {
    e.preventDefault();
    if (setRoomStatus) {
      const didConfirm = confirm(
        "Do you want to change the room status to not ready?"
      );
      if (didConfirm) {
        const postpaymentModeJSON = {
          roomStatus: ROOM_AVAILABILITY_CONSTANTS.NOT_READY,
          roomNumber: Number(roomNumber),
        };
        dispatch(updateroomAvailability(postpaymentModeJSON));
      }
    } else {
      alert(
        "Your current role doesn't have permission to change the room status!"
      );
    }
  };

  const RenderColonItem = ({ keyType, value, isColorRequired }) => (
    <div className="row">
      <div className="text-right">{keyType}</div>
      <div>:</div>
      <div className={`${isColorRequired ? "text-[#F5002F] font-bold" : ""}`}>
        {value}
      </div>
    </div>
  );

  const textPadder = (n) => {
    const padText = n.toString().padStart(2, "0");
    return padText;
  };

  // const dateExtractor = (arr) => {
  //   if (arr) {
  //     console.log(
  //       "inside de",
  //       `${textPadder(arr[2])}-${textPadder(arr[1])}-${textPadder(arr[0])}`
  //     );

  //     return `${textPadder(arr[2])}-${textPadder(arr[1])}-${textPadder(
  //       arr[0]
  //     )}`;
  //   }
  // };

  // const timeExtractor = (arr) => {
  //   if (arr) {
  //     return `${textPadder(arr[3])}:${textPadder(arr[4])}`;
  //   }
  // };

  const dateExtractor = (dateTimeObj) => {
    if (dateTimeObj) {
      if (dateTimeObj.includes(" ")) {
        return dateTimeObj.split(" ")[0];
      } else {
        return dateTimeObj.split("T")[0];
      }
    }
  };

  const timeExtractor = (dateTimeObj) => {
    if (dateTimeObj) {
      if (dateTimeObj.includes(" ")) {
        return dateTimeObj.split(" ")[1];
      } else {
        return dateTimeObj.split("T")[1];
      }
    }
  };

  const baseCheckInValidation = {
    advance: { disabled: false },
    checkInUpdate: { disabled: false },
    checkOut: { disabled: false },
    roomShift: { disabled: false },
    maintenance: { disabled: false },
    additionalServices: { disabled: false },
    restaurantServices: { disabled: false },
    checkInRemove: { disabled: false },
  };

  const baseOtherCheckInValidations = {
    advance: { disabled: false },
    checkInUpdate: { disabled: false },
    checkOut: { disabled: false },
    roomShift: { disabled: false },
    maintenance: { disabled: false },
    additionalServices: { disabled: false },
    restaurantServices: { disabled: false },
    checkInRemove: { disabled: false },
  };

  const ROOM_VALIDATION_MAP = {
    [ROOM_AVAILABILITY_CONSTANTS.CHECK_IN_AC]: baseCheckInValidation,
    [ROOM_AVAILABILITY_CONSTANTS.CHECK_IN_NON_AC]: baseCheckInValidation,
    [ROOM_AVAILABILITY_CONSTANTS.DAYUSE_AC]: baseOtherCheckInValidations,
    [ROOM_AVAILABILITY_CONSTANTS.DAYUSE_NON_AC]: baseOtherCheckInValidations,
    [ROOM_AVAILABILITY_CONSTANTS.CONTINUE_AC]: baseOtherCheckInValidations,
    [ROOM_AVAILABILITY_CONSTANTS.CONTINUE_NON_AC]: baseOtherCheckInValidations,
    [ROOM_AVAILABILITY_CONSTANTS.AVAILABLE]: {
      checkIn: { disabled: false },
      notReady: { disabled: false },
      maintenance: { disabled: false },
      rollBack: { disabled: false },
    },
    [ROOM_AVAILABILITY_CONSTANTS.IN_PROGRESS_AVAILABLE]: {
      checkIn: { disabled: false },
      notReady: { disabled: false },
      maintenance: { disabled: false },
      rollBack: { disabled: false },
    },
    [ROOM_AVAILABILITY_CONSTANTS.NOT_READY]: {
      available: { disabled: false },
      maintenance: { disabled: false },
      rollBack: { disabled: false },
    },
    [ROOM_AVAILABILITY_CONSTANTS.IN_PROGRESS_NOT_READY]: {
      available: { disabled: false },
      maintenance: { disabled: false },
      rollBack: { disabled: false },
    },
    [ROOM_AVAILABILITY_CONSTANTS.ROOM_SHIFT]: {
      maintenance: { disabled: false },
    },
    [ROOM_AVAILABILITY_CONSTANTS.MAINTENANCE]: {
      maintenance: { disabled: false },
    },
    [ROOM_AVAILABILITY_CONSTANTS.BLOCK]: {
      maintenance: { disabled: false },
    },
    [ROOM_AVAILABILITY_CONSTANTS.RESERVED_ROOMS]: {
      checkIn: { disabled: false },
      maintenance: { disabled: false },
    },
  };

  const getRoomValidations = (availabilityStatus) => {
    return ROOM_VALIDATION_MAP[availabilityStatus] || {};
  };

  const deleteBooking = (id) => {
    if (otherPermissions.deletePermission) {
      const didConfirm = confirm(`Do you want to delete the reservation?`);
      if (didConfirm) {
        dispatch(deletereservation(id));
      }
    } else {
      alert(
        "Your current role doesn't have permission to delete a reservation!"
      );
    }
  };

  const getDate = () => {
    const today = new Date();
    return today.toISOString().slice(0, 16);
  };

  const markNoShow = (reservation) => {
    if (otherPermissions.noShowPermission) {
      const didConfirm = confirm(
        `Do you want to mark the booking as no show - ${reservation.bookingId}?`
      );
      if (didConfirm) {
        dispatch(noShow(reservation));
      }
    } else {
      alert(
        "Your current role doesn't have permission to mark booking as no show"
      );
    }
  };

  const onClickNewBooking = () => {
    if (reservationPermissions.addPermission) {
      navigate("/reservation");
    } else {
      alert(
        "Your current role doesn't have permission to create a new booking!"
      );
    }
  };

  const onCheckinRollBack = (e, bookingId, name) => {
    if (otherPermissions.rollBackCheckinToReservation) {
      if (bookingId) {
        const response = confirm(
          `Do you want to rollback ${name} from checkin to reservation?`
        );
        if (response) {
          dispatch(rollbackCheckIn(bookingId));
        }
      }
    } else {
      alert("Your current role doesn't have permission to do rollback!");
    }
  };

  const onCheckoutRollBack = (bookingId, name) => {
    if (otherPermissions.rollBackCheckoutToCheckin) {
      if (bookingId) {
        const response = confirm(
          `Do you want to rollback ${name} from checkout to checkin?`
        );
        if (response) {
          dispatch(rollbackCheckOut(bookingId));
        }
      }
    } else {
      alert("Your current role doesn't have permission to do rollback!");
    }
  };

  // console.log("fetch booking type data is", fetchBookingTypeData);

  const getAdvanceAmount = (reservationAdvanceAmount, bookingId) => {
    const advanceDetails = fetchAdvanceTypeData?.findLast(
      (item) =>
        item.bookingId === bookingId &&
        item.paidStatus !== ADVANCE_PAID_STATUS.ADDITIONAL_SERVICES &&
        item.paidStatus !== ADVANCE_PAID_STATUS.RESTAURANT_SERVICES
    );
    let advanceAmount;
    if (advanceDetails) {
      advanceAmount =
        advanceDetails.grossAmount - advanceDetails.remainingBalance;
    } else {
      advanceAmount = reservationAdvanceAmount;
    }
    return advanceAmount;
  };

  const onClickRestaurantOrders = (todayBooking) => {
    const { bookingId } = todayBooking;
    navigate("/restaurantAdditional", { state: { bookingId } });
  };

  const userData1 = JSON.parse(localStorage.getItem("loginData"));
  const dashboardTheme = userData1?.dashboardTheme || "#1E2D2B";
  return (
    <>
      <div
        className="timeline-container text-xs md:text-sm overflow-x-auto flex flex-col"
        style={{ height: timelineHeight }}
      >
        {showDetailsBar && (
          // <div className="rounded-md overflow-auto border-2 border-black w-[80%] max-w-[400px] lg:max-w-[500px] sm:w-[60%] md:w-[40%] fixed right-0 top-[10%] p-3 bg-white shadow-2xl z-10">
          //   <div className="max-h-[80vh] overflow-auto">
          //     <div className="flex justify-between mb-3">
          //       <h1 className="font-bold lg:text-xl text-sm">Mr.Trebo</h1>
          //       <div className="flex">
          //         <button className="mr-3">
          //           <BsThreeDotsVertical className="text-lg" />
          //         </button>
          //         <button onClick={() => setShowDetailsBar(false)}>
          //           <IoClose className="text-lg" />
          //         </button>
          //       </div>
          //     </div>
          //     <div className="flex">
          //       <button className="text-[10px] md:text-sm border rounded-xl border-black px-4 py-1 mr-2">
          //         Arriving
          //       </button>
          //       <button className="text-[10px] md:text-sm border rounded-xl border-black px-4 py-1">
          //         9:30
          //       </button>
          //     </div>
          //     <hr className="border-[#B3B3B3] border my-2 lg:my-3" />
          //     <div>
          //       <h1 className="text-sm lg:text-lg mb-2 font-[600]">
          //         Reservation 1 Details
          //       </h1>
          //       <p>Number of Guests</p>
          //       <span>1</span>
          //     </div>
          //     <hr className="border-[#B3B3B3] border my-2 lg:my-3" />
          //     <div>
          //       <h1 className="text-sm lg:text-lg mb-3 font-[600]">
          //         Booking Details
          //       </h1>
          //       <div className="flex gap-5 mb-3">
          //         <div>
          //           <p>Check-In</p>
          //           <h1 className="lg:text-[16px] text-[13px]">
          //             Tue, 12 Apr 2025
          //           </h1>
          //         </div>
          //         <div>
          //           <p>Check-Out</p>
          //           <h1 className="lg:text-[16px] text-[13px]">
          //             Tue, 12 Apr 2025
          //           </h1>
          //         </div>
          //       </div>
          //       <div className="flex gap-5">
          //         <div>
          //           <p>Booking Duration</p>
          //           <h1 className="lg:text-[16px] text-[13px]">7 Nights</h1>
          //         </div>
          //         <div>
          //           <p>Number of Rooms</p>
          //           <h1 className="lg:text-[16px] text-[13px]">1</h1>
          //         </div>
          //       </div>
          //       <div className="mt-4">
          //         <h1 className="text-sm lg:text-lg font-[600]">
          //           Booking Details
          //         </h1>
          //         <p className="text-xs lg:text-[16px] font-[100]">
          //           B2B | Large Corporate | B2B-32258704481187
          //         </p>
          //       </div>
          //       <div className="mt-4">
          //         <h1 className="text-sm lg:text-lg font-semibold">
          //           Corporate Name
          //         </h1>
          //         <p className="text-xs lg:text-[16px]">
          //           Ruptub Solutions Pvt. Ltd (Treebo)
          //         </p>
          //       </div>
          //       <div className="my-4">
          //         <h1 className="text-sm lg:text-lg font-semibold">
          //           Owner Phone
          //         </h1>
          //         <p className="text-xs">9322800123</p>
          //       </div>
          //       <div className="my-4">
          //         <h1 className="text-sm lg:text-lg font-semibold">
          //           Room Assigned
          //         </h1>
          //         <p>Check in Pending</p>
          //       </div>
          //       <div className="my-4">
          //         <h1 className="text-sm lg:text-lg font-semibold">
          //           Internal Remarks/Special Requests
          //         </h1>
          //         <p className="text-xs">N/A</p>
          //       </div>
          //       <div className="flex items-center justify-between my-2">
          //         <h1 className="text-sm lg:text-lg font-semibold">
          //           Total Payable Balance
          //         </h1>
          //         <p className="text-[#31DA5C] text-sm lg:text-lg">₹0.00</p>
          //       </div>
          //       <div className="flex justify-end">
          //         <button className="bg-[#002D61] rounded-2xl text-white px-4 py-2">
          //           Guarantee
          //         </button>
          //       </div>
          //       <button className="p-2 text-white bg-[#31DA5C] rounded-md mb-4">
          //         Check In
          //       </button>
          //       <div className="flex">
          //         <button className="text-[#31DA5C] mr-3 border p-2 border-[#31DA5C] rounded-md">
          //           View Booking Details
          //         </button>
          //         <button className="p-2 text-white bg-[#31DA5C] rounded-md">
          //           Check In
          //         </button>
          //       </div>
          //     </div>
          //   </div>
          // </div>
          <div
            id="reservationDetailed"
            className="h-[80vh] rounded-md overflow-auto border-2 border-black w-[80%] sm:w-[60%] md:w-[40%] max-w-[300px] lg:max-w-[350px] pb-4 fixed right-0  p-3 bg-white shadow-2xl z-10"
          >
            <div className="h-full overflow-y-auto text-[10px] md:text-[12px]">
              <div className="flex my-4">
                <h1 className="flex-grow text-center font-bold text-[12px] md:text-[14px] xl:text-[16px]">
                  Booking <span className="text-[#F5002F]">Details</span>
                </h1>
                <button onClick={() => setShowDetailsBar(false)}>
                  <ImCross />
                </button>
              </div>
              <hr className="border-gray-500" />
              {checkInDetailsFetchStatus === statusCodes.LOADING ||
              bookingTypeDataFetchStatus === statusCodes.LOADING ? (
                <div className="flex justify-center items-center w-full h-full">
                  <MoonLoader color="#3ac87f" size={40} />
                </div>
              ) : (
                <div>
                  <p className="my-1">
                    <span className="text-[10px] mr-2">Name:</span>
                    <span className="text-[#F5002F] font-bold text-[12px] md:text-[14px] xl:text-[16px]">
                      {checkInDetailsData?.guestName ||
                        fetchBookingTypeData?.guestName}
                    </span>
                  </p>
                  <hr className="border-gray-500" />
                  <div className="flex flex-col gap-0 my-2">
                    <RenderColonItem
                      keyType={"Company"}
                      value={fetchBookingTypeData?.companyName}
                      isColorRequired
                    />
                    <RenderColonItem
                      keyType={"Number of guests"}
                      value={fetchBookingTypeData?.noOfPersons}
                    />
                    {/* <RenderColonItem
                    keyType={"Check-In/Time"}
                    value={`${dateExtractor(
                      fetchBookingTypeData?.checkIn
                    )}/${timeExtractor(fetchBookingTypeData?.checkIn)}`}
                  /> */}
                    <RenderColonItem
                      keyType={"Check-In/Time"}
                      value={`${dateExtractor(
                        checkInDetailsData?.checkInDate ||
                          fetchBookingTypeData?.checkIn
                      )}/${timeExtractor(
                        checkInDetailsData?.checkInDate ||
                          fetchBookingTypeData?.checkIn
                      )}`}
                    />
                    <RenderColonItem
                      keyType={"Check-Out/Time"}
                      value={`${dateExtractor(
                        checkInDetailsData?.checkOutDate ||
                          fetchBookingTypeData?.checkOut
                      )}/${timeExtractor(
                        checkInDetailsData?.checkOutDate ||
                          fetchBookingTypeData?.checkOut
                      )}`}
                    />
                    <RenderColonItem
                      keyType={"Booking Duration"}
                      value={fetchBookingTypeData?.noOfNights}
                    />
                    <RenderColonItem
                      keyType={"Booking Type"}
                      value={fetchBookingTypeData?.bookingType}
                    />
                    <RenderColonItem
                      keyType={"No. of Rooms"}
                      value={fetchBookingTypeData?.noOfRooms}
                    />
                    <RenderColonItem
                      keyType={"Room Type"}
                      value={fetchBookingTypeData?.roomType}
                      isColorRequired
                    />
                    <RenderColonItem
                      keyType={"Booking ID"}
                      value={fetchBookingTypeData?.bookingId}
                    />
                    <RenderColonItem
                      keyType={"Phone Number"}
                      value={fetchBookingTypeData?.phone}
                    />
                    <RenderColonItem
                      keyType={"Current Status"}
                      value={fetchBookingTypeData?.reservationStatus}
                    />{" "}
                  </div>
                  <hr className="border-gray-500" />
                  <div className="flex flex-col gap-0 my-2">
                    <RenderColonItem
                      keyType={"Gross Amount"}
                      value={fetchBookingTypeData?.grossAmount}
                    />
                    <RenderColonItem
                      keyType={"Advance"}
                      value={getAdvanceAmount(
                        fetchBookingTypeData?.advanceAmount,
                        fetchBookingTypeData?.bookingId
                      )}
                    />
                    <RenderColonItem
                      keyType={"Balance"}
                      value={
                        fetchBookingTypeData?.grossAmount -
                        getAdvanceAmount(
                          fetchBookingTypeData?.advanceAmount,
                          fetchBookingTypeData?.bookingId
                        )
                      }
                    />
                  </div>
                  {fetchBookingTypeData?.reservationStatus !==
                  PERSON_STATUS.NO_SHOW ? (
                    <div className="flex justify-center gap-2 flex-wrap mt-4">
                      <button
                        onClick={() =>
                          onAdvanceFromUserDetails(fetchBookingTypeData)
                        }
                        className="border border-black bg-[#32ABF8] mr-2 text-white text-sm rounded-md px-3 py-1 effect-btn"
                      >
                        Advance
                      </button>
                      {(fetchBookingTypeData?.reservationStatus ===
                        PERSON_STATUS.RESERVED_ROOMS ||
                        fetchBookingTypeData?.reservationStatus ===
                          PERSON_STATUS.RESERVED) &&
                        (getAdvanceAmount(
                          fetchBookingTypeData?.advanceAmount,
                          fetchBookingTypeData?.bookingId
                        ) !== 0 ? (
                          <button
                            className=" border border-black bg-[#00AF8A] mr-2 text-white text-sm rounded-md px-3 py-1 effect-btn"
                            onClick={() => {
                              markNoShow({
                                bookingId: fetchBookingTypeData?.bookingId,
                              });
                              setShowDetailsBar(false);
                            }}
                          >
                            No Show
                          </button>
                        ) : (
                          <button
                            className="border border-black bg-[#00AF8A] mr-2 text-white text-sm rounded-md px-3 py-1 effect-btn"
                            onClick={() => {
                              deleteBooking(fetchBookingTypeData?.id);
                              setShowDetailsBar(false);
                            }}
                          >
                            Delete
                          </button>
                        ))}
                      <button
                        className="border border-black bg-[#31DA5C] text-white text-sm rounded-md px-3 py-1 effect-btn"
                        onClick={() => setShowDetailsBar(false)}
                      >
                        Close
                      </button>
                      {(fetchBookingTypeData?.reservationStatus ===
                        PERSON_STATUS.RESERVED_ROOMS ||
                        fetchBookingTypeData?.reservationStatus ===
                          PERSON_STATUS.RESERVED) && (
                        <button
                          className="border border-black bg-[#D60077] text-white text-sm rounded-md px-2 py-1 effect-btn"
                          onClick={() => {
                            if (reservationPermissions.editPermission) {
                              navigate("/reservationupdate", {
                                state: fetchBookingTypeData?.id,
                              });
                            } else {
                              alert(
                                "Your current role doesn't have permission to update reservation!"
                              );
                            }
                          }}
                        >
                          Update Reservation
                        </button>
                      )}
                    </div>
                  ) : (
                    <p className="text-center text-sm font-bold text-green-500">
                      Person marked as no show
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
        <div
          className="timeline-header"
          style={{
            gridTemplateColumns: `${headingsLength} repeat(${noOfDays}, minmax(240px, auto))`,
          }}
        >
          <div
            style={{ backgroundColor: dashboardTheme }}
            className="relative room-cell text-capitalize flex flex-col justify-center items-center"
          >
            <div
              className="frontdesk-bg w-full cursor-pointer"
              onClick={onClickNewBooking}
            >
              <IoMdAddCircleOutline className="text-[15px] mr-1" /> New Booking
            </div>
            <div className="absolute top-0 h-[105%] w-full bg-[#1E2D2B] z-[-1] border-y border-y-[#999999]"></div>
          </div>
          {dates.map((date) => {
            const dateObject = new Date(date);
            return date === formatDateLocal(new Date()) ? (
              <div
                className="date-cell  text-[9px] sm:text-[12px] 2xl:text-[12px]"
                key={date}
              >
                <span className="bg-[#34C759] text-white p-1 px-2 mr-2 rounded-sm">
                  {date.slice(8)}{" "}
                </span>
                <span>Today</span>
              </div>
            ) : (
              <div
                className="date-cell text-[9px] sm:text-[12px] 2xl:text-[14px]"
                key={date}
              >
                <span className="inline-block m-auto ">{`${date.slice(
                  8
                )} ${dateObject.toLocaleDateString("en-US", {
                  weekday: "short",
                })}`}</span>
              </div>
            );
          })}
        </div>
        {Array.isArray(finalestData) &&
          finalestData?.map((room, index) => {
            const todayDate = new Date().toISOString().split("T")[0];
            const todayBooking = room.bookings.findLast((item) => {
              return item.start <= todayDate && item.end >= todayDate;
            });
            const todayCheckedIn = todayBooking
              ? todayBooking.type !== "RESERVED ROOMS" &&
                todayBooking.type !== "Reserved" &&
                todayBooking.type !== "Checked Out"
              : false;
            const todayBookingPresent = Boolean(todayBooking);
            const { availabilityStatus } = room;
            const validations = getRoomValidations(availabilityStatus);
            // console.log("validations for", todayBooking?.guest, validations);
            // if (room.roomNumber === 101) {
            //   console.log(
            //     "thevalidations are ",
            //     room.availabilityStatus,
            //     room.roomNumber,
            //     validations,

            //     validations?.roomShift?.disabled ?? true
            //   );
            // }
            const onPayServices = (todayBooking) => {
              if (advancePermissions.addPermission) {
                navigate("/advancepage", {
                  state: {
                    bookingId: todayBooking.bookingId,
                    paidStatus: "ADDL",
                  },
                });
              } else {
                alert(
                  "Your current role doesn't have permission to add advances!"
                );
              }
            };

            const onPayRestaurant = (todayBooking) => {
              if (advancePermissions.addPermission) {
                navigate("/advancepage", {
                  state: {
                    bookingId: todayBooking.bookingId,
                    paidStatus: "RS",
                  },
                });
              } else {
                alert(
                  "Your current role doesn't have permission to add advances!"
                );
              }
            };

            return (
              <div
                className="timeline-row flex-grow max-h-[45px]"
                style={{
                  gridTemplateColumns: `${headingsLength} repeat(${
                    noOfDays * 24
                  }, minmax(10px, auto))`,
                }}
                key={index}
              >
                <div className="room-cell">
                  <div className="w-full relative z-[1] cursor-pointer">
                    <div
                      className="the-bg-img flex justify-between h-full px-1"
                      style={{
                        backgroundImage: `url(${room.statusImages?.[0]})`,
                      }}
                      onClick={() => changeActiveBar(room.roomNumber)}
                    >
                      <div
                        className={`w-fit p-[2px] px-[4px] rounded-sm flex items-center`}
                      >
                        <span className=" text-[9px] sm:text-[12px] 2xl:text-[14px] mr-1">
                          {room.roomNumber}
                        </span>
                      </div>
                    </div>
                    <div
                      style={{ backgroundColor: dashboardTheme }}
                      className="absolute top-0 left-[0px] cal-hei z-[-1] border-b-[#999999] border-b-2"
                    ></div>
                    <ul
                      style={{ backgroundColor: dashboardTheme }}
                      className={`rounded-md shadow-xl absolute  top-[-8px] right-[-160px] text-white text-xs p-2 flex flex-col gap-2 transition-all duration-300 ease-in-out transform ${
                        activeRoomBarNo === Number(room.roomNumber)
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-0 pointer-events-none"
                      }`}
                    >
                      <li>
                        <button
                          // className={`${
                          //   !todayReserved
                          //     ? "text-yellow-800"
                          //     : "text-yellow-400"
                          // } text-yellow-400 hover:text-yellow-800 w-full text-left`}
                          className={`text-yellow-400 hover:text-yellow-800 disabled:text-yellow-800`}
                          onClick={(e) =>
                            onCheckIn(todayBooking, Number(room.roomNumber), e)
                          }
                          // disabled={!todayReserved}

                          {...{
                            disabled: true,
                            ...(validations?.checkIn || {}),
                          }}
                        >
                          Checkin
                        </button>
                      </li>
                      {/* <li>
                        <button
                          className={`${
                            todayBooking ? "text-white" : "text-gray-500"
                          } hover:text-gray-500 w-full text-left cursor-pointer disabled:text-gray-500`}
                          onClick={(e) => onAdvances(todayBooking, e)}
                          disabled={
                            !todayBookingPresent ||
                            (validations?.advance?.disabled ?? true)
                          }
                        >
                          Advances
                        </button>
                      </li> */}
                      <li>
                        <button
                          className={`text-white disabled:text-gray-500 hover:text-gray-500 w-full text-left cursor-pointer`}
                          disabled={
                            validations?.checkInUpdate?.disabled ?? true
                          }
                          onClick={() =>
                            onCheckInUpdate(todayBooking.bookingId)
                          }
                        >
                          Checkin Update
                        </button>
                      </li>
                      <li>
                        <button
                          className={`text-white disabled:text-gray-500 hover:text-gray-500 w-full text-left cursor-pointer`}
                          onClick={(e) => onTariffChange(e)}
                        >
                          Tariff Change
                        </button>
                      </li>
                      <li>
                        <button
                          className={`text-white disabled:text-gray-500 hover:text-gray-500 w-full text-left cursor-pointer`}
                          {...{
                            disabled: validations?.roomShift?.disabled ?? true,
                          }}
                          onClick={(e) =>
                            onShiftRoom(
                              e,
                              room.roomNumber,
                              todayBooking.bookingId
                            )
                          }
                        >
                          Room Shift
                        </button>
                      </li>
                      <li className="">
                        <button
                          className={`text-yellow-400 hover:text-yellow-800 disabled:text-yellow-800 w-full text-left cursor-pointer`}
                          {...{
                            disabled: validations?.checkOut?.disabled ?? true,
                          }}
                          onClick={() => {
                            if (checkoutPermissions.addPermission) {
                              navigate("/checkout", {
                                state: todayBooking.bookingId,
                              });
                            } else {
                              alert(
                                "Your current role doesn't have permission to checkout!"
                              );
                            }
                          }}
                        >
                          Checkout
                        </button>
                      </li>
                      <li>
                        <button
                          className={`${
                            todayBooking ? "text-white" : "text-gray-500"
                          } hover:text-gray-500 w-full text-left cursor-pointer disabled:text-gray-500`}
                          onClick={(e) => onAddServices(todayBooking, e)}
                          disabled={
                            !todayBookingPresent ||
                            (validations?.additionalServices?.disabled ?? true)
                          }
                        >
                          Add Services
                        </button>
                      </li>
                      <li>
                        <button
                          className={`text-white disabled:text-gray-500 hover:text-gray-500 w-full text-left cursor-pointer`}
                          onClick={() => onPayServices(todayBooking)}
                        >
                          Pay Services
                        </button>
                      </li>
                      <li>
                        {" "}
                        <button
                          className={`text-white disabled:text-gray-500 hover:text-gray-500 w-full text-left cursor-pointer`}
                          {...{
                            disabled:
                              validations?.maintenance?.disabled ?? true,
                          }}
                          onClick={(e) => onMaintenance(e)}
                        >
                          Maintenance
                        </button>
                      </li>
                      <li>
                        {" "}
                        <button
                          className={`text-white disabled:text-gray-500 hover:text-gray-500 w-full text-left cursor-pointer`}
                          {...{
                            disabled: validations?.available?.disabled ?? true,
                          }}
                          onClick={(e) => onClickAvailable(e, room.roomNumber)}
                        >
                          Available
                        </button>
                      </li>
                      <li>
                        <button
                          className={`text-white disabled:text-gray-500 hover:text-gray-500 w-full text-left cursor-pointer`}
                          onClick={onClickNewBooking}
                        >
                          Reservation
                        </button>
                      </li>
                      <li>
                        <button
                          className={`text-white disabled:text-gray-500 hover:text-gray-500 w-full text-left cursor-pointer`}
                          disabled={
                            !(Boolean(todayBookingPresent) && todayCheckedIn) ||
                            (validations?.checkInRemove?.disabled ?? true)
                          }
                          // disabled={
                          //   !(Boolean(todayBookingPresent) && todayCheckedIn)
                          // }
                          // {...{
                          //   disabled: validations?.rollBack?.disabled ?? true,
                          // }}
                          onClick={(e) =>
                            onCheckinRollBack(
                              e,
                              todayBooking?.bookingId,
                              todayBooking?.guest
                            )
                          }
                        >
                          Checkin Remove
                        </button>
                      </li>
                      <li>
                        <button
                          disabled={
                            !(Boolean(todayBookingPresent) && todayCheckedIn) ||
                            (validations?.rollBack?.disabled ?? true)
                          }
                          onClick={() =>
                            onCheckoutRollBack(
                              todayBooking?.bookingId,
                              todayBooking?.guest
                            )
                          }
                          className={`text-white disabled:text-gray-500 hover:text-gray-500 w-full text-left cursor-pointer`}
                        >
                          Roll Back
                        </button>
                      </li>
                      {/* <li>
                        <button
                          className={`text-white disabled:text-gray-500 hover:text-gray-500 w-full text-left cursor-pointer`}
                        >
                          Only NonAC Room
                        </button>
                      </li> */}
                      <li>
                        {" "}
                        <button
                          className={`text-white disabled:text-gray-500 hover:text-gray-500 w-full text-left cursor-pointer`}
                          {...{
                            disabled: validations?.notReady?.disabled ?? true,
                          }}
                          onClick={(e) => onClickNotReady(e, room.roomNumber)}
                        >
                          Not Ready
                        </button>
                      </li>
                      <li>
                        {" "}
                        <button
                          className={`text-white disabled:text-gray-500 hover:text-gray-500 w-full text-left cursor-pointer`}
                          {...{
                            disabled:
                              validations?.restaurantServices?.disabled ?? true,
                          }}
                          onClick={() => onClickRestaurantOrders(todayBooking)}
                        >
                          Restaurant Orders
                        </button>
                      </li>
                      <li>
                        {" "}
                        <button
                          className={`text-white disabled:text-gray-500 hover:text-gray-500 w-full text-left cursor-pointer`}
                          onClick={() => onPayRestaurant(todayBooking)}
                        >
                          Pay Restaurant
                        </button>
                      </li>
                      {/* <li>
                        <button
                          className={`text-white disabled:text-gray-500 hover:text-gray-500 w-full text-left cursor-pointer`}
                        >
                          Take Away
                        </button>
                      </li> */}
                    </ul>
                  </div>
                </div>
                {dates.map((date) => {
                  const isOccupied = room?.bookings?.some((guest) => {
                    return (
                      new Date(date) >= new Date(guest.start) &&
                      new Date(date) < new Date(guest.end)
                    );
                  });
                  return (
                    <div
                      key={date}
                      className={`${isOccupied ? "" : "date-right-b"}`}
                      style={{
                        gridColumn: `${getGridColumn(date)} / ${
                          getGridColumn(date) + 24
                        }`,
                        gridRow: 1,
                      }}
                    ></div>
                  );
                })}
                {room?.bookings?.map((booking, i) => {
                  let startCol = getGridColumn(
                    booking.start,
                    booking.startTime
                  );
                  let endCol = getGridColumn(booking.end, booking.endTime);
                  let startedBefore = false;
                  let notEndedYet = false;
                  if (
                    (startCol < 2 && endCol <= 2) ||
                    (startCol >= dates.length * 24 + 2 &&
                      endCol > dates.length * 24 + 2)
                  ) {
                    return null;
                  }
                  if (startCol < 2) {
                    startCol = 2;
                    startedBefore = true;
                  }
                  if (endCol > dates.length * 24 + 2) {
                    endCol = dates.length * 24 + 2;
                    notEndedYet = true;
                  }
                  const maxSpanWidth = `${(endCol - startCol) * 10}px`;
                  return (
                    <div
                      key={i}
                      className="booking-block py-1 text-white cursor-pointer"
                      style={{
                        gridColumn: `${startCol} / ${endCol}`,
                        gridRow: 1,
                      }}
                      onClick={() => {
                        setShowDetailsBar(true);
                        // dispatch(fetchLatestBookingDetails(booking.bookingId));
                        dispatch(fetchBookingType(booking.bookingId));
                        dispatch(
                          fetchCheckInDetailsByBookingId(booking.bookingId)
                        );
                      }}
                    >
                      <div
                        id={booking.bookingId}
                        className={`overflow-hidden w-full h-full border-[#6E6E6E] border-2 ${
                          !startedBefore ? "rounded-l-2xl" : ""
                        } ${
                          !notEndedYet ? "rounded-r-2xl" : ""
                        } flex justify-center items-center`}
                        style={{
                          backgroundColor: getColorPallete(booking.type),
                          maxWidth: maxSpanWidth,
                        }}
                      >
                        <span className="truncate block w-full text-center">
                          {booking.guest}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
      </div>
    </>
  );
};

export default Timeline;
