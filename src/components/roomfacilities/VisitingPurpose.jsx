import React, { useEffect } from "react";
import { useState } from "react";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import {
  fetchVisitingType,
  postVisitingType,
  deleteVisitingType,
  updateVisitingType,
} from "../../redux/reducers/RoomFacilitiesReducers/visitingpurposeTypeSlice";
import { useDispatch, useSelector } from "react-redux";
import { AiOutlineDelete } from "react-icons/ai";
import statusCodes from "../../utils/statusCodes";

const VisitingPurpose = () => {
  const [name, setName] = useState("");
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  const dispatch = useDispatch();
  const { fetchData, postData, putData, deleteData } = useSelector(
    (state) => state.rootReducer.visitingpurposeTypeReducer
  );
  const { fetchVistingTypeData, visitingTypeDataFetchStatus } = fetchData;
  const { postVisitingTypeData, visitingTypeDataPostStatus } = postData;
  const { putVisitingTypeData, visitingTypeDataPutStatus } = putData;
  const { deleteVisitingTypeData, visitingTypeDataDeleteStatus } = deleteData;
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
    dispatch(fetchVisitingType());
  };

  useEffect(() => {
    if (visitingTypeDataPostStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [visitingTypeDataPostStatus]);

  useEffect(() => {
    if (visitingTypeDataPutStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [visitingTypeDataPutStatus]);

  useEffect(() => {
    if (visitingTypeDataDeleteStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [visitingTypeDataDeleteStatus]);

  const onClickSave = () => {
    if (updatingMode.isUpdatingModeOn) {
      const result = confirm(
        `Do you want to update ${updatingMode.visitTypeData.visitingPurpose} to ${name}?`
      );
      if (result) {
        dispatch(
          updateVisitingType({
            visitId: updatingMode.visitTypeData.visitingId,
            visitingPurpose: name,
          })
        );
        setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
        setName("");
      }
    } else {
      const result = confirm(`Do you want to add ${name} to the visit type?`);
      if (result) {
        const postRoomJSON = {
          visitingType: name,
        };
        dispatch(postVisitingType(postRoomJSON));
        setName("");
      }
    }
  };
  const handleNameChange = (e) => {
    const value = e.target.value;
    // if (/^[A-Za-z ]*$/.test(value)) {
    //   setName(value);
    // }
    setName(value);
  };

  const onDelete = (visitTypeItem) => {
    const result = confirm(
      `Do you want to delete ${visitTypeItem.visitingPurpose} from visit types?`
    );
    if (result) {
      dispatch(deleteVisitingType(visitTypeItem.visitingId));
    }
  };

  return (
    <div>
      <div className="sm:flex text-center justify-center p-1 items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
        <h1 className="w-full sm:w-[159px] lg:w-[119px] sm:text-[17px] lg:text-[18.9px] font-semibold">
          Visiting Purpose <span className="text-red-500">*</span>
        </h1>
        <input
          id="name"
          name="name"
          type="text"
          value={name}
          onChange={handleNameChange}
          placeholder="Eg: Business Purpose"
          required
          className="w-full border-2 border-gray-300 rounded px-1 py-2 focus:outline-none h-[35px] sm:h-[41px] lg:h-[47px] lg:w-[500px]"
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
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Visiting Purpose
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Action
              </div>
            </div>
            <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto text-black">
              {fetchVistingTypeData &&
                Array.isArray(fetchVistingTypeData) &&
                fetchVistingTypeData.map((visitTypeItem, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-3 border-b last:border-b-0 hover:bg-gray-100 transition"
                  >
                    <div
                      className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-4 w-[99px] shrink-0
  text-center"
                    >
                      <input type="checkbox" />
                      <span>{index + 1}</span>
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {visitTypeItem.visitingPurpose}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px] flex justify-evenly"
                    >
                      <button
                        onClick={() => {
                          setName(visitTypeItem.visitingPurpose);
                          setUpdatingMode({
                            isUpdatingModeOn: true,
                            visitTypeData: visitTypeItem,
                          });
                        }}
                      >
                        <MdEdit
                          className="text-[#1E2D2B] cursor-pointer"
                          size={16}
                        />
                      </button>
                      <button onClick={() => onDelete(visitTypeItem)}>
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

export default VisitingPurpose;
