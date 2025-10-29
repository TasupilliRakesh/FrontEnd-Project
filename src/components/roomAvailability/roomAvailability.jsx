import { useRef, useState } from "react";
import { MdEdit } from "react-icons/md";

import { MdDelete } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import statusCodes from "../../utils/statusCodes";
import {
  fetchroomAvailability,
  postroomAvailability,
  deleteroomAvailability,
  updateroomAvailability,
  resetroomAvailabilityState,
} from "../../redux/reducers/roomAvailabilityReducer";
import { fetchRoomsNumber } from "../../redux/reducers/RoomFacilitiesReducers/roomsNumberSlice";
import {
  fetchRoom,
  postRoom,
  deleteRoom,
  updateRoom,
} from "../../redux/reducers/RoomFacilitiesReducers/roomStatusReducer";
import { useEffect } from "react";
import { SlArrowUp } from "react-icons/sl";
import { IoIosArrowDown } from "react-icons/io";
import ROOM_AVAILABILITY_CONSTANTS from "../../utils/constants";
const Roomavailability = () => {
  const [number, setNumber] = useState();
  const [status, setStatus] = useState("");
  const [isSaveDisabled, setIsSaveDisabled] = useState(false);
  const [iseditSaveDisabled, setIsEditSaveDisabled] = useState(true);
  const [isdeleteSaveDisabled, setIsDeleteSaveDisabled] = useState(true);
  const cleardata = () => {
    setNumber("");
    setStatus("");
  };

  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  const role = [
    { id: 1, name: "Ac" },
    { id: 2, name: "Non-Ac" },
    { id: 3, name: "Ac" },
    { id: 4, name: "Ac" },
    { id: 5, name: "Non-Ac" },
    { id: 6, name: "Ac" },
  ];
  const dispatch = useDispatch();
  // const {fetchData ,postData , putData ,deleteData } = useSelector(
  // (states )=>states .rootReducer .paymentMode
  // );
  const { fetchData, postData, putData, deleteData } = useSelector(
    (states) => states.rootReducer.roomAvailabilityReducer
  );
  //const {fetchpaymentModeData  ,paymentModeDataFetchMode }=fetchData ;
  // const { postpaymentModeData, paymentModeDataPostMode } = postData;
  // const { putpaymentModeData, paymentModeDataPutMode } = putData;
  // const { deletePhoneNoData, paymentfModeDataDeleteMode } = deleteData ;
  //console.log ("fetchpaymentModeData ",fetchpaymentModeData )
  const { fetchroomAvailabilityData, roomAvailabilityDataFetchMode } =
    fetchData;
  const { postroomAvailabilityData, roomAvailabilityDataPostMode } = postData;
  const { putroomAvailabilityData, roomAvailabilityDataPutMode } = putData;
  const { deleteroomAvailabilityData, roomAvailabilityDataDeleteMode } =
    deleteData;

  useEffect(() => {
    getData();
  }, [dispatch]);

  const { fetchRoomData } = useSelector(
    (states) => states.rootReducer.roomReducer.fetchData
  );
  useEffect(() => {
    dispatch(fetchRoom());
  }, []);
  //console .log ("fetchRoom ",fetchRoom )
  const getData = (e) => {
    dispatch(fetchroomAvailability());
  };

  useEffect(() => {
    if (roomAvailabilityDataDeleteMode === statusCodes.SUCCESS) {
      getData();
    }
  }, [roomAvailabilityDataDeleteMode]);

  useEffect(() => {
    if (roomAvailabilityDataPutMode === statusCodes.SUCCESS) {
      getData();
    }
  }, [roomAvailabilityDataPutMode]);

  useEffect(() => {
    if (roomAvailabilityDataPostMode === statusCodes.SUCCESS) {
      getData();
    }
  }, [roomAvailabilityDataPostMode]);
  const { fetchRoomsNumberData } = useSelector(
    (states) => states.rootReducer.roomsNumberReducer.fetchData
  );
  //const { fetchRoomsNumberData ,roomsNumberDataFetchStatus }=fetchData ;
  useEffect(() => {
    dispatch(fetchRoomsNumber());
  }, []);

  const onClickSave = () => {
    if (updatingMode.isUpdatingModeOn) {
      const result = confirm(
        `Do you want to update ${updatingMode.roomAvailability.roomNumber}?`
      );
      if (result) {
        if (status === undefined || number === undefined) {
          alert("Please enter both room status and room number ");
        } else {
          const postpaymentModeJSON = {
            roomStatus: status,

            roomNumber: Number(number),
          };
          dispatch(updateroomAvailability(postpaymentModeJSON));
          cleardata("");
          //dispatch (postroomAvailability (postpaymentModeJSON ));
        }

        setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
        //setName ("");
      }
    } else {
      const result = confirm(
        `Do you want to add room number ${number} to the list ?`
      );
      if (result) {
        if (status === undefined || number === undefined) {
          alert("Please enter both room status and room number ");
        } else {
          const postpaymentModeJSON = {
            roomStatus: status,

            roomNumber: Number(number),
          };
          dispatch(postroomAvailability(postpaymentModeJSON));
          cleardata("");
        }
        //setName ("");
      }
    }
  };
  // const handleNameChange = (e) => {
  // const value = e.target.value;
  // // if (/^[A-Za-z ]*$/.test(value)) {
  // // setName(value);
  // // }
  // setName (value );
  // };
  const onDelete = (roomAvailibility) => {
    const result = confirm(
      `Do you want to delete ${roomAvailibility.roomNumber} from  room  numbers available ?`
    );
    if (result) {
      dispatch(deleteroomAvailability(roomAvailibility));
      cleardata("");
    }
  };

  const handledelete = () => {
    const selected = updatingMode.roomAvailability;
    if (!selected?.roomAvailabilityId) {
      // console.warn("No record selected for deletion.");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this record?")) return;
    dispatch(deleteroomAvailability(selected));
    cleardata("");
  };

  useEffect(() => {
    if (roomAvailabilityDataPostMode === statusCodes.ERROR) {
      alert(postroomAvailabilityData);
      cleardata("");
    } else if (roomAvailabilityDataPostMode === statusCodes.SUCCESS) {
      alert("Data posted Successfully!");
    }
  }, [roomAvailabilityDataPostMode]);
  useEffect(() => {
    if (roomAvailabilityDataPutMode === statusCodes.ERROR) {
      alert(putroomAvailabilityData);
      cleardata("");
    } else if (roomAvailabilityDataPutMode === statusCodes.SUCCESS) {
      alert("Data Updated Successfully!");
    }
  }, [roomAvailabilityDataPutMode]);
  useEffect(() => {
    if (roomAvailabilityDataDeleteMode === statusCodes.ERROR) {
      alert(deleteroomAvailabilityData);
      cleardata("");
    } else if (roomAvailabilityDataDeleteMode === statusCodes.SUCCESS) {
      alert("Data Deleted Successfully!");
    }
  }, [roomAvailabilityDataDeleteMode]);
  useEffect(() => {
    return () => {
      // console.log('resetting all the reducers')
      dispatch(resetroomAvailabilityState());
    };
  }, []);

  //const [isRoomOpen ,setIsRoomOpen ]=useState (false );
  //const bookingTypeRef =useRef ();

  // useEffect (()=>{
  // const handleClickOutside =(event )=>{
  // if (
  // bookingTypeRef.current &&
  // !bookingTypeRef.current.contains(event.target)
  // ){
  // setIsRoomOpen (false );
  // }
  // };
  // document.addEventListener("mousedown", handleClickOutside);
  // return () => document.removeEventListener("mousedown", handleClickOutside);
  // },[]);

  //const toggleBookingType =(type )=>{
  // setFormData ((prev )=>({
  // ...prev ,
  // bookingType: prev.bookingType.includes(type)
  // ? prev.bookingType.filter((item) => item !== type)
  // : [...prev.bookingType ,type ],
  // }));
  //};
  // useEffect (()=>

  //,[status ])
  return (
    <div>
      <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-center mb-6 ">
        Room <span className="text-red-500">Availability </span>
      </h1>
      <div className="sm:flex justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
        <h1 className="sm:w-[141px] lg:w-[153px] text-center text-[13px] sm:text-[15.1px] lg:text-[15.1px] font-semibold">
          Room No <span className="text-red-500">*</span>
        </h1>
        <select
          value={number}
          className="border-2 border-gray-300 text-[11px] ml-1 mr-1 sm:text-sm rounded px-3 py-2 focus:outline-none h-[31px] sm:h-[33px] lg:h-[41px] w-[96%] sm:w-[58%] lg:w-[80%]"
          onChange={(e) => {
            setNumber(e.target.value);
          }}
        >
          <option>--Select your room number -- </option>
          {Array.isArray(fetchRoomsNumberData) &&
            fetchRoomsNumberData.map((item, indexes) => (
              <option className="" key={indexes}>
                {item.roomNumber}{" "}
              </option>
            ))}
        </select>
      </div>
      <div className="sm:flex justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit ">
        <h1 className=" sm:w-[141px] lg:w-[153px] text-[13px] text-center sm:text-[15.1px] lg:text-[15.1px] font-semibold">
          Room Status <span className="text-red-500">*</span>
        </h1>
        <select 
          value={status}
          className="border-2 border-gray-300 text-[11px] ml-1 mr-1 sm:text-sm rounded px-3 py-2 focus:outline-none h-[31px] sm:h-[33px] lg:h-[41px] w-[96%] sm:w-[58%] lg:w-[80%]"
          onChange={(e) => {
            setStatus(e.target.value);
          }}
          required>
            <option value="">Select room status</option>
            {Object.values(ROOM_AVAILABILITY_CONSTANTS).map(item => 
              <option value={item}>{item}</option>
              
            )}
          </select>        
      </div>
      <div className="m-auto flex justify-center items-center gap-1 ">
        <button
          // className="w-[70px] sm:w-[91px] lg:w-[99px] h-[31px] sm:h-[35px] lg:h-[39px] sm:text-[19px] text-[17px] text-[white] bg-[#1E2D2B] mt-9 sm:mt-9 lg:mt-9 rounded-[10px] "
          className={`${
            isSaveDisabled ? "bg-gray-400 cursor-not-allowed" : "bg-[#1E2D2B]"
          } w-[70px] sm:w-[91px] lg:w-[99px] h-[31px] sm:h-[35px] lg:h-[39px] sm:text-[19px] text-[17px] text-[white] mt-9 sm:mt-9 lg:mt-9 rounded-[10px]`}
          onClick={onClickSave}
          hidden={isSaveDisabled}
        >
          Add
        </button>
        {/* <button
          className="w-[70px] sm:w-[91px] lg:w-[99px] h-[31px] sm:h-[35px] lg:h-[39px] sm:text-[19px] text-[17px] text-[white] bg-[#EF6782] mt-9 sm:mt-9 lg:mt-9 rounded-[10px] "
          //onClick ={onClickSave }
        >
          Save
        </button> */}
        <button
          // className="w-[70px] sm:w-[91px] lg:w-[99px] h-[31px] sm:h-[35px] lg:h-[39px] sm:text-[19px] text-[17px] text-[white] bg-[#00C4DC] mt-9 sm:mt-9 lg:mt-9 rounded-[10px] "
          className={`${
            iseditSaveDisabled
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-[#00C4DC]"
          } w-[70px] sm:w-[91px] lg:w-[99px] h-[31px] sm:h-[35px] lg:h-[39px] sm:text-[19px] text-[17px] text-[white] mt-9 sm:mt-9 lg:mt-9 rounded-[10px]`}
          onClick={onClickSave}
          hidden={iseditSaveDisabled}
        >
          Update
        </button>
        <button
          // className="w-[70px] sm:w-[91px] lg:w-[99px] h-[31px] sm:h-[35px] lg:h-[39px] sm:text-[19px] text-[17px] text-[white] bg-[#D60077] mt-9 sm:mt-9 lg:mt-9 rounded-[10px] "
          //onClick ={onClickSave }
          className={`${
            isdeleteSaveDisabled
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-[#D60077]"
          } w-[70px] sm:w-[91px] lg:w-[99px] h-[31px] sm:h-[35px] lg:h-[39px] sm:text-[19px] text-[17px] text-[white] mt-9 sm:mt-9 lg:mt-9 rounded-[10px]`}
          onClick={handledelete}
          hidden={iseditSaveDisabled}
        >
          Trash
        </button>
      </div>
      {/* <div className="p-4 w-full flex flex-col gap-4 items-center">
        <div className="bg-[#1E2D2B] text-white w-full sm:w-[50%] lg:w-[70%] rounded-full flex items-center justify-between px-6 py-1 sm:py-3 shadow-md">
          <div className="flex justify-evenly items-center gap-4 w-[27%]">
            <input type="checkbox" />
            <span className="text-[11px] sm:text-[15px] lg:text-[18px]">
              SL
            </span>
          </div>
          <div className="w-[33%] text-[11px] sm:text-[15px] lg:text-[18px] text-center">
            Room No
          </div>
          <div className="w-[33%] text-[11px] sm:text-[15px] lg:text-[18px] text-center">
            Room Status
          </div>
          <div className="w-[19%] text-[11px] sm:text-[15px] lg:text-[18px] text-center">
            Action
          </div>
        </div>

        <div className="bg-white border-2 border-gray-300 overflow-y-auto h-[190px] sm:h-[190px] lg:h-[190px] w-full sm:w-[50%] lg:w-[70%] rounded-xl shadow-md mt-4">
          {Array.isArray(fetchroomAvailabilityData) &&
            fetchroomAvailabilityData.map((room, indexes) => (
              <div
                key={indexes}
                className="flex items-center justify-between px-6 py-3 border-b last:border-b-0 hover:bg-gray-100 transition"
              >
                <div className="flex justify-evenly items-center gap-4 w-[27%]">
                  <input type="checkbox" />
                  <span>{indexes + 1}</span>
                </div>
                <div className="w-[30%] text-center font-medium">
                  {room.roomNumber}
                </div>
                <div className="w-[30%] text-center font-medium">
                  {room.roomStatus}
                </div>
                <div className="w-[19%] text-left flex gap-4 justify-evenly items-center">
                  <MdEdit
                    className="text-[#1E2D2B] cursor-pointer"
                    size={16}
                    onClick={() => {
                      //setName (payment .name );
                      setNumber(room.roomNumber);
                      setStatus(room.roomStatus);
                      setUpdatingMode({
                        isUpdatingModeOn: true,
                        roomAvailability: room,
                      });
                      setIsSaveDisabled(true);
                      setIsEditSaveDisabled(false);
                      setIsDeleteSaveDisabled(false);
                    }}
                  />
                  <MdDelete
                    className="text-[#F5002F] cursor-pointer"
                    size={16}
                    onClick={() => onDelete(room)}
                  />
                </div>
              </div>
            ))}
        </div>
      </div> */}

      <div className="p-4 w-full flex flex-col gap-4 items-center">
        <div className="w-full sm:w-[79%] lg:w-[69.3%] overflow-x-auto">
          <div className="min-w-[700px]">
            <div className="bg-[#1E2D2B] text-white rounded-full flex items-center justify-between px-1 py-1 sm:py-3 shadow-md">
              <div
                className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-4 w-[99px] shrink-0
  text-center"
              >
                <input type="checkbox" />
                <span className="text-[11px] sm:text-[13.9px] lg:text-[15.7px]">
                  SL
                </span>
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[15.7px]"
              >
                Room Number
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[15.7px]"
              >
                Room Status
              </div>

              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[15.7px]"
              >
                Action
              </div>
            </div>

            <div className="bg-white border-2 border-gray-300 center rounded-xl shadow-md mt-4 h-[430px] overflow-y-auto text-black">
              {fetchroomAvailabilityData &&
                Array.isArray(fetchroomAvailabilityData) &&
                fetchroomAvailabilityData.map((room, indexes) => (
                  <div
                    key={indexes}
                    className="flex items-center justify-between px-1 py-5 border-b last:border-b-0 hover:bg-gray-100 transition"
                  >
                    <div
                      className="flex justify-evenly items-center sm:gap-1 lg:gap-4 w-[99px] shrink-0
  text-center text-[11px] sm:text-[13.9px] lg:text-[15.7px] "
                    >
                      <input type="checkbox" />
                      <span className="lg:text-[13.7px]">{indexes + 1}</span>
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[15.7px]"
                    >
                      {room.roomNumber}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[15.7px]"
                    >
                      {room.roomStatus}
                    </div>

                    <div
                      className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                    >
                      <MdEdit
                        className="text-[#1E2D2B] cursor-pointer"
                        size={16}
                        onClick={() => {
                          //setName (payment .name );
                          setNumber(room.roomNumber);
                          setStatus(room.roomStatus);
                          setUpdatingMode({
                            isUpdatingModeOn: true,
                            roomAvailability: room,
                          });
                          setIsSaveDisabled(true);
                          setIsEditSaveDisabled(false);
                          setIsDeleteSaveDisabled(false);
                        }}
                      />
                      <MdDelete
                        className="text-[#F5002F] cursor-pointer"
                        size={16}
                        onClick={() => onDelete(room)}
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
export default Roomavailability;
