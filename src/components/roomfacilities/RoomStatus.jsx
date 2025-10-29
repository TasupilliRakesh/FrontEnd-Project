import React, { useRef } from "react";
import { useState } from "react";

import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import occupied from "../../assets/occupied.png";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchRoom,
  postRoom,
  deleteRoom,
  updateRoom,
} from "../../redux/reducers/RoomFacilitiesReducers/roomStatusReducer";
import ROOM_AVAILABILITY_CONSTANTS from "../../utils/constants";
const RoomStatus = () => {
  const [name, setName] = useState("");
  const [value, setValue] = useState("");
  const [color, setColor] = useState("");
  const fileRef = useRef(null);
  const roles = [
    { id: 1, name: "Ac" },
    { id: 2, name: "Non-Ac" },
    { id: 3, name: "Ac" },
    { id: 4, name: "Ac" },
    { id: 5, name: "Non-Ac" },
    { id: 6, name: "Ac" },
  ];
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  const dispatch = useDispatch();
  useEffect(() => {
    getData();
  }, [dispatch]);

  const getData = () => {
    dispatch(fetchRoom());
  };
  const { fetchData, postData, putData, deleteData } = useSelector(
    (states) => states.rootReducer.roomReducer
  );
  const { fetchRoomData, roomDataFetchMode } = fetchData;
  const { postroomData, roomDataPostMode } = postData;
  const { putroomData, roomDataPutMode } = putData;
  const { deleteRoomData, roomDataDeleteMode } = deleteData;

  useEffect(() => {
    getData();
  }, [roomDataPostMode]);
  useEffect(() => {
    getData();
  }, [roomDataPutMode]);
  useEffect(() => {
    getData();
  }, [roomDataDeleteMode]);

  const onClickSave = (e) => {
    e.preventDefault();
    if (updatingMode.isUpdatingModeOn) {
      const result = confirm(
        `Do you want to update ${updatingMode.roomUpdateData.roomStatus} to ${name}?`
      );
      if (result) {
        const formData = new FormData();
        formData.append("roomStatus", name);
        formData.append("image", value);
        formData.append("color", color);
        dispatch(
          updateRoom({
            id: updatingMode.roomUpdateData.roomStatusId,
            formData: formData,
          })
        );
        setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
      }
    } else {
      const result = confirm(`Do you want to add details to room status?`);
      if (result) {
        const formData = new FormData();
        formData.append("roomStatus", name);
        formData.append("image", value);
        formData.append("color", color);
        // console.log("data of the room status : ......", formData);
        dispatch(postRoom(formData));
      }
    }
    setName("");
    setValue("");
    setColor("");
    fileRef.current.value = "";
  };
  const onDelete = (room) => {
    const result = confirm(
      `Do you want to delete ${room.roomStatus} from room status?`
    );
    if (result) {
      dispatch(deleteRoom(room.roomStatusId));
    }
  };
  return (
    <div>
      <form onSubmit={onClickSave}>
        <div className="sm:flex text-center justify-center items-center gap-1 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
          <h1 className="w-full sm:w-[185px] lg:w-[149px] text-[11.1px] sm:text-[13.9px] lg:text-[17.9px] font-semibold">
            Room Status <span className="text-red-500">*</span>
          </h1>
          <select 
          className="w-full border-2 border-gray-300 rounded text-[11px] sm:text-sm px-1 py-2 focus:outline-none h-[35px] sm:h-[41px] lg:h-[47px] lg:w-[430px]"
          name="name" id="name" value={name} onChange={e => setName(e.target.value)} required>
            {Object.values(ROOM_AVAILABILITY_CONSTANTS).map(item => 
              <option value={item}>{item}</option>
              
            )}
          </select>
          {/* <input
            id="name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Eg: Available"
            required
            className="w-full border-2 border-gray-300 rounded text-[11px] sm:text-sm px-1 py-2 focus:outline-none h-[35px] sm:h-[41px] lg:h-[47px] lg:w-[430px]"
          /> */}
        </div>
        <div className="sm:flex text-center justify-center items-center gap-1 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
          <h1 className="w-full sm:w-[129px] lg:w-[149px] text-[11.1px] sm:text-[13.9px] lg:text-[17.9px] font-semibold">
            Image <span className="text-red-500">*</span>
          </h1>
          <input
            type="file"
            ref={fileRef}
            onChange={(e) => setValue(e.target.files[0])}
            className="w-full border-2 border-gray-300 rounded text-[11px] sm:text-sm px-1 py-2 focus:outline-none h-[35px] sm:h-[41px] lg:h-[47px] sm:w-[279px] lg:w-[430px]"
            // focus:outline-none focus:ring-2 focus:ring-gray-400
          />
        </div>
        {/* <div className="sm:flex text-center justify-center items-center gap-1 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
          <h1 className="w-full sm:w-[185px] lg:w-[149px] text-[11.1px] sm:text-[13.9px] lg:text-[17.9px] font-semibold">
            Color <span className="text-red-500">*</span>
          </h1>
          <input
            id="name"
            name="name"
            type="text"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            placeholder="Eg: AC"
            required
            className="w-full border-2 border-gray-300 rounded text-[11px] sm:text-sm px-1 py-2 focus:outline-none h-[35px] sm:h-[41px] lg:h-[47px] lg:w-[430px]"
          />
        </div> */}
        <div className="sm:flex text-center justify-center items-center gap-2 sm:gap-4 lg:gap-6 m-auto mt-11 w-fit">
          <h1 className="w-full sm:w-[185px] lg:w-[149px] text-[11.1px] sm:text-[13.9px] lg:text-[17.9px] font-semibold">
            Color <span className="text-red-500">*</span>
          </h1>
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-[50px] h-[35px] sm:h-[41px] lg:h-[47px] border border-gray-300 rounded cursor-pointer"
            title="Pick a color"
          />
          <input
            type="text"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            placeholder="Eg: #50d71e"
            required
            className="w-full border-2 border-gray-300 rounded text-[11px] sm:text-sm px-2 py-2 focus:outline-none h-[35px] sm:h-[41px] lg:h-[47px] lg:w-[430px]"
          />
        </div>
        <div className="m-auto flex justify-center items-center">
          <button
            className="w-[70px] sm:w-[91px] lg:w-[99px] h-[31px] sm:h-[35px] lg:h-[39px] sm:text-[19px] text-[17px] text-[white] bg-[#1E2D2B] mt-9 sm:mt-9 lg:mt-9 rounded-[10px]"
            type="submit"
          >
            Save{" "}
          </button>
        </div>
      </form>

      <div className="p-4 w-full flex flex-col gap-4  overflow-auto">
        <div className="w-full sm:w-[79%] lg:w-[50%] m-auto sm:overflow-x-auto overflow-x-auto lg:overflow-visible">
          <div className="min-w-[600px]">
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
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Room Status
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Color
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Images
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Action
              </div>
            </div>
            <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto text-black">
              {fetchRoomData &&
                Array.isArray(fetchRoomData) &&
                fetchRoomData.map((room, index) => (
                  <div
                    className="flex items-center justify-between py-3 border-b last:border-b-0 hover:bg-gray-100 transition"
                    key={index}
                  >
                    <div
                      className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-4 w-[99px] shrink-0
  text-center"
                    >
                      <input type="checkbox" />
                      <span className="text-[9px] sm:text-[15px] lg:text-[18px]">
                        {index + 1}
                      </span>
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {room.roomStatus}
                    </div>
                    {/* <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  {room.color}
                </div> */}
                    <div className="text-center">
                      <div
                        className="sm:w-[60px] lg:w-[70px] h-[55px] sm:h-[60px] lg:h-[70px] w-[80px] rounded border border-gray-300 mx-auto"
                        style={{ backgroundColor: room.color }}
                      ></div>
                      <div className="text-[11px] sm:text-[13.9px] lg:text-[13.7px] mt-1">
                        {room.color}
                      </div>
                    </div>

                    <div
                      className="sm:w-[75px] lg:w-[87px] h-[49px] sm:h-[75px] lg:h-[87px] w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      <img
                        className="w-full h-full"
                        src={room.roomStatusImages}
                        alt=""
                      />
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px] flex justify-evenly"
                    >
                      <MdEdit
                        className="text-[#1E2D2B] cursor-pointer"
                        size={16}
                        onClick={() => {
                          setName(room.roomStatus);
                          setColor(room.color);

                          setUpdatingMode({
                            isUpdatingModeOn: true,
                            roomUpdateData: room,
                          });
                          //onClickSave  ();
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
export default RoomStatus;
