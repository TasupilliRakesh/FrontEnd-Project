import React, { useEffect } from "react";
import { useState } from "react";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import {
  fetchRoomsNumber,
  postRoomsNumber,
  deleteRoomsNumber,
  updateRoomsNumber,
  resetRoomNumberSlice,
} from "../../redux/reducers/RoomFacilitiesReducers/roomsNumberSlice";
import { fetchRoomNoAndStatus } from "../../redux/reducers/allRoomStatusSlice";
import { useDispatch, useSelector } from "react-redux";
import statusCodes from "../../utils/statusCodes";
import formTypes from "../../utils/formTypes";

const RoomNumber = () => {
  const [name, setName] = useState("");
  const [formTypeValue, setFormTypeValue] = useState("");
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  const dispatch = useDispatch();
  const { fetchData, postData, putData, deleteData } = useSelector(
    (state) => state.rootReducer.roomsNumberReducer
  );
  const { fetchRoomsNumberData, roomsNumberDataFetchStatus } = fetchData;
  const { postRoomsNumberData, roomsNumberDataPostStatus } = postData;
  const { putRoomsNumberData, roomsNumberDataPutStatus } = putData;
  const { deleteRoomsNumberData, roomsNumberDataDeleteStatus } = deleteData;
  useEffect(() => {
    getData();
  }, [dispatch]);

  useEffect(() => {
    if (roomsNumberDataPostStatus === statusCodes.SUCCESS) {
      getData();
      reloadRoomsNoDashboard();
    }
    else if (roomsNumberDataPostStatus === statusCodes.ERROR)  {
      alert(postRoomsNumberData);
    }
    return () => {
      dispatch(resetRoomNumberSlice())      
    }
  }, [roomsNumberDataPostStatus]);

  useEffect(() => {
    if (roomsNumberDataPutStatus === statusCodes.SUCCESS) {
      getData();
      reloadRoomsNoDashboard();
    }
    if (roomsNumberDataPutStatus === statusCodes.ERROR) {
      alert(putRoomsNumberData);
    }
  }, [roomsNumberDataPutStatus]);

  useEffect(() => {
    if (roomsNumberDataDeleteStatus === statusCodes.SUCCESS) {
      getData();
      reloadRoomsNoDashboard();
    }
  }, [roomsNumberDataDeleteStatus]);

  const getData = () => {
    dispatch(fetchRoomsNumber());
  };

  const reloadRoomsNoDashboard = () => {
    dispatch(fetchRoomNoAndStatus());
  };

  const roles = [
    { id: 1, name: "Ac" },
    { id: 2, name: "Non-Ac" },
    { id: 3, name: "Ac" },
    { id: 4, name: "Ac" },
    { id: 5, name: "Non-Ac" },
    { id: 6, name: "Ac" },
  ];

  const onClickSave = () => {
    if (updatingMode.isUpdatingModeOn) {
      const result = confirm(`Do you want to update room details?`);
      if (result) {
        dispatch(
          updateRoomsNumber({
            oldRoomNo: Number(updatingMode.roomNumberData.roomNumber),
            newRoomNo: Number(name),
            formType: formTypeValue,
          })
        );
      }

      setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
    } else {
      const result = confirm(
        `Do you want to add ${name} to the room numbers type?`
      );
      if (result) {
        const postRoomJSON = {
          roomNo: Number(name),
          formType: formTypeValue,
        };
        dispatch(postRoomsNumber(postRoomJSON));
      }
    }
    setName("");
    setFormTypeValue("");
  };
  const handleNameChange = (e) => {
    const value = e.target.value;
    // if (/^[A-Za-z ]*$/.test(value)) {
    //   setName(value);
    // }
    setName(value);
  };

  const onDelete = (roomNumberItem) => {
    const result = confirm(
      `Do you want to delete ${roomNumberItem.roomNumber} from room numbers type?`
    );
    if (result) {
      dispatch(deleteRoomsNumber(roomNumberItem.roomNumber));
    }
  };

  return (
    <div>
      <div className="sm:flex justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
        <h1 className="w-[125px] sm:w-[141px] lg:w-[153px] text-[13px] sm:text-[16.1px] lg:text-[17.9px] font-semibold">
          Room Number <span className="text-red-500">*</span>
        </h1>
        <input
          id="name"
          name="name"
          type="text"
          value={name}
          onChange={handleNameChange}
          placeholder="Eg: 201"
          required
          className="border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[31px] sm:h-[33px] lg:h-[41px] w-[150px] sm:w-[250px] lg:w-[450px]"
          // focus:outline-none focus:ring-2 focus:ring-gray-400
        />
      </div>
      <div className="sm:flex justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
        <h1 className="w-[125px] sm:w-[141px] lg:w-[153px] sm:text-[17px] lg:text-[18.9px] font-semibold">
          Form Type
        </h1>
        <select
          value={formTypeValue}
          onChange={(e) => {
            setFormTypeValue(e.target.value);
          }}
          className="border-2 border-gray-300 rounded py-2 focus:outline-none h-[37px] sm:h-[39px] lg:h-[41px] text-[11px] sm:text-[15px] w-[150px] sm:w-[250px] lg:w-[450px]"
        >
          <option value="">-- Select Form Type --</option>
          <option value="Visible">Visible</option>
          <option value="Hidden">Hidden</option>
          {/* {formTypes.map((formTypeItem, index) => (
            <option key={index} value={formTypeItem}>
              {formTypeItem}
            </option>
          ))} */}
        </select>
      </div>
      <div className="m-auto flex justify-center items-center">
        <button
          className="w-[70px] sm:w-[91px] lg:w-[99px] h-[31px] sm:h-[35px] lg:h-[39px] sm:text-[19px] text-[17px] text-[white] bg-[#1E2D2B] mt-9 sm:mt-9 lg:mt-9 rounded-[10px]"
          onClick={onClickSave}
        >
          Save
        </button>
      </div>





      <div className="p-4 w-full flex flex-col gap-4  overflow-auto">
        <div className="w-full sm:w-[79%] lg:w-[50%] m-auto sm:overflow-x-auto overflow-x-auto lg:overflow-visible">
          <div className="min-w-[300px]">
            <div className="bg-[#1E2D2B] text-white rounded-full flex items-center justify-between px-1 py-1 sm:py-3 shadow-md">
              <div
                className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-4 w-[99px] shrink-0
  text-center"
              >
                <input type="checkbox" />
                <span className="text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  SL
                </span>
              </div>
              <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
            Room Number
          </div>
          <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
            Form Type
          </div>
          <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
            Action
          </div>
              
            </div > 
            <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto text-black">
            {fetchRoomsNumberData &&
            Array.isArray(fetchRoomsNumberData) &&
            fetchRoomsNumberData.length > 0 &&
            fetchRoomsNumberData.map((roomNumberItem, index) => (
              <div
                key={roomNumberItem.id}
                className="flex items-center justify-between py-3 border-b last:border-b-0 hover:bg-gray-100 transition"
              >
                <div className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-4 w-[99px] shrink-0
  text-center">
                  <input type="checkbox" />
                  <span>{index + 1}</span>
                </div>
                <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  {roomNumberItem.roomNumber}
                </div>
                <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  {roomNumberItem?.formType}
                </div>
                <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px] flex justify-evenly">
                  <button
                    onClick={() => {
                      setName(roomNumberItem.roomNumber);
                      setFormTypeValue(roomNumberItem.formType);
                      setUpdatingMode({
                        isUpdatingModeOn: true,
                        roomNumberData: roomNumberItem,
                      });
                    }}
                  >
                    <MdEdit
                      className="text-[#1E2D2B] cursor-pointer"
                      size={16}
                    />
                  </button>
                  <button onClick={() => onDelete(roomNumberItem)}>
                    <MdDelete
                      className="text-[#F5002F] cursor-pointer"
                      size={16}
                    />
                  </button>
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

export default RoomNumber;
