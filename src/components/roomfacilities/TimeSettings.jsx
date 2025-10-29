import React, { useEffect } from "react";
import { useState } from "react";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import {
  fetchTimeType,
  postTimeType,
  deleteTimeType,
  updateTimeType,
} from "../../redux/reducers/RoomFacilitiesReducers/timesettingsTypeSlice";
import { useDispatch, useSelector } from "react-redux";
import { AiOutlineDelete } from "react-icons/ai";
import statusCodes from "../../utils/statusCodes";

const RoomType = () => {
  const [name, setName] = useState("");
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  const dispatch = useDispatch();
  const { fetchData, postData, putData, deleteData } = useSelector(
    (state) => state.rootReducer.timesettingsTypeReducer
  );
  const { fetchTimeTypeData, timeTypeDataFetchStatus } = fetchData;
  const { postTimeTypeData, timeTypeDataPostStatus } = postData;
  const { putTimeTypeData, timeTypeDataPutStatus } = putData;
  const { deleteTimeTypeData, timeTypeDataDeleteStatus } = deleteData;
  // console.log('ftt', fetchTimeTypeData)
  const roles = [
    { id: 1, name: "Ac" },
    { id: 2, name: "Non-Ac" },
    { id: 3, name: "Ac" },
    { id: 4, name: "Ac" },
    { id: 5, name: "Ac" },
    { id: 6, name: "Ac" },
  ];
  useEffect(() => {
    getData();
  }, [dispatch]);

  const getData = () => {
    dispatch(fetchTimeType());
  };

  useEffect(() => {
    if (timeTypeDataPostStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [timeTypeDataPostStatus]);

  useEffect(() => {
    // console.log("updating put status", timeTypeDataPutStatus);
    if (timeTypeDataPutStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [timeTypeDataPutStatus]);

  useEffect(() => {
    if (timeTypeDataDeleteStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [timeTypeDataDeleteStatus]);

  const onClickSave = () => {
    if (updatingMode.isUpdatingModeOn) {
      const result = confirm(
        `Do you want to update ${updatingMode.timeTypeData.timeSet} to ${name}?`
      );
      if (result) {
        dispatch(
          updateTimeType({
            timeId: updatingMode.timeTypeData.timeSettingId,
            timeSet: name,
          })
        );
        setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
        setName("");
      }
    } else {
      const result = confirm(`Do you want to add ${name} to the time type?`);
      if (result) {
        const postTimeJSON = {
          timeSet: name,
        };
        dispatch(postTimeType(postTimeJSON));
        setName("");
      }
    }
  };

  const onDelete = (timeTypeItem) => {
    const result = confirm(
      `Do you want to delete ${timeTypeItem.timeSet} from time types?`
    );
    if (result) {
      dispatch(deleteTimeType(timeTypeItem.timeSettingId));
    }
  };

  return (
    <div>
      <div className="sm:flex text-center p-2 justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
        <h1 className="w-full sm:w-[159px] lg:w-[119px] sm:text-[17px] lg:text-[18.9px] font-semibold">
          Time Settings <span className="text-red-500">*</span>
        </h1>
        <input
          id="name"
          name="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Eg: 10:00am"
          required
          className="w-full border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[35px] sm:h-[41px] lg:h-[47px] lg:w-[500px]"
          // focus:outline-none focus:ring-2 focus:ring-gray-400
        />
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
            Time Settings
          </div>
          <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
            Action
          </div>
              
            </div > 
            <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto text-black">
            {fetchTimeTypeData && Array.isArray(fetchTimeTypeData.data) &&
            fetchTimeTypeData.data.map((timeTypeItem, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-3 border-b last:border-b-0 hover:bg-gray-100 transition"
              >
                <div className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-4 w-[99px] shrink-0
  text-center">
                  <input type="checkbox" />
                  <span>{index + 1}</span>
                </div>
                <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  {timeTypeItem.timeSet}
                </div>
                <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px] flex justify-evenly">
                  <button
                    onClick={() => {
                      setName(timeTypeItem.timeSet);
                      setUpdatingMode({
                        isUpdatingModeOn: true,
                        timeTypeData: timeTypeItem,
                      });
                    }}
                  >
                    <MdEdit
                      className="text-[#1E2D2B] cursor-pointer"
                      size={16}
                    />
                  </button>
                  <button onClick={() => onDelete(timeTypeItem)}>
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

export default RoomType;
