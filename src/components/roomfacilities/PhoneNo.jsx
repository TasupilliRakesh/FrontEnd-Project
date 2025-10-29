import React, { useEffect } from "react";
import { useState } from "react";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import formTypes from "../../utils/formTypes";
import { useDispatch, useSelector } from "react-redux";
import statusCodes from "../../utils/statusCodes";
import {
  fetchPhoneNo,
  postPhoneNo,
  deletePhoneNo,
  updatePhoneNo,
} from "../../redux/reducers/RoomFacilitiesReducers/phoneNumberSlice";

const PhoneNo = () => {
  const [name, setName] = useState("");
  const [formTypeValue, setFormTypeValue] = useState("");
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  const dispatch = useDispatch();
  const { fetchData, postData, putData, deleteData } = useSelector(
    (state) => state.rootReducer.phoneNumberReducer
  );
  const { fetchPhoneNoData, phoneNoDataFetchStatus } = fetchData;
  const { postPhoneNoData, phoneNoDataPostStatus } = postData;
  const { putPhoneNoData, phoneNoDataPutStatus } = putData;
  const { deletePhoneNoData, phoneNoDataDeleteStatus } = deleteData;

  useEffect(() => {
    getData();
  }, [dispatch]);

  const getData = () => {
    dispatch(fetchPhoneNo());
  };

  useEffect(() => {
    if (phoneNoDataPostStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [phoneNoDataPostStatus]);

  useEffect(() => {
    if (phoneNoDataPutStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [phoneNoDataPutStatus]);

  useEffect(() => {
    if (phoneNoDataDeleteStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [phoneNoDataDeleteStatus]);

  const onClickSave = () => {
    if (updatingMode.isUpdatingModeOn) {
      const result = confirm(`Do you want to update phone number details?`);
      if (result) {
        const formData = {
          formfield: formTypeValue,
          phoneNumber: name,
          phoneNumberId: updatingMode.phoneNoData.phoneId,
        };
        dispatch(updatePhoneNo(formData));
      }
      setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
    } else {
      const result = confirm(
        `Do you want to add ${name} to the phone numbers?`
      );
      if (result) {
        const formData = {
          phoneNumber: name,
          formfield: formTypeValue,
        };
        dispatch(postPhoneNo(formData));
      }
    }
    setName("");
    setFormTypeValue("");
  };

  const onDelete = (phoneNumberItem) => {
    const result = confirm(
      `Do you want to delete the ${phoneNumberItem.phoneNumber} from phone numbers?`
    );
    if (result) {
      dispatch(deletePhoneNo(phoneNumberItem.phoneId));
    }
  };
  const roles = [
    { id: 1, name: "Ac" },
    { id: 2, name: "Non-Ac" },
    { id: 3, name: "Ac" },
    { id: 4, name: "Ac" },
    { id: 5, name: "Ac" },
    { id: 6, name: "Ac" },
  ];
  return (
    <div>
      <div className="flex justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
        <h1 className="w-[165px] sm:w-[159px] lg:w-[119px] sm:text-[17px] lg:text-[18.9px] font-semibold">
          Phone No <span className="text-red-500">*</span>
        </h1>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Eg: 123456789"
          required
          className="w-full border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[35px] sm:h-[41px] lg:h-[47px] lg:w-[500px]"
          // focus:outline-none focus:ring-2 focus:ring-gray-400
        />
      </div>
      <div className="flex justify-center align-items-center mt-4">
        <h1 className="w-[165px] sm:w-[159px] lg:w-[140px] sm:text-[17px] lg:text-[18.9px] font-semibold">
          Form Type
        </h1>
        <select
          value={formTypeValue}
          onChange={(e) => {
            setFormTypeValue(e.target.value);
          }}
          className="border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[37px] sm:h-[39px] lg:h-[41px] w-full lg:w-[500px]"
        >
          <option value="">-- Select Form Type --</option>
          {formTypes.map((formTypeItem, index) => (
            <option key={index} value={formTypeItem}>
              {formTypeItem}
            </option>
          ))}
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
      <div className="p-4 w-full flex flex-col gap-4 items-center">
        <div className="bg-[#1E2D2B] text-white w-full sm:w-[50%] lg:w-[50%] rounded-full flex items-center justify-between px-6 py-1 sm:py-3 shadow-md">
          <div className="flex justify-evenly items-center gap-4 w-[27%]">
            <input type="checkbox" />
            <span className="text-[11px] sm:text-[15px] lg:text-[18px]">
              SL
            </span>
          </div>
          <div className="w-[33%] text-[11px] sm:text-[15px] lg:text-[18px] text-center">
            Phone Number
          </div>
          <div className="w-[21%] text-[11px] sm:text-[15px] lg:text-[18px] text-center">
            Action
          </div>
        </div>

        <div className="bg-white border-2 border-gray-300 overflow-y-auto h-[190px] sm:h-[190px] lg:h-[190px] w-full sm:w-[50%] lg:w-[50%] rounded-xl shadow-md mt-4">
          {fetchPhoneNoData.map((phoneNoItem, index) => (
            <div
              key={phoneNoItem.phoneId}
              className="flex items-center justify-between px-6 py-3 border-b last:border-b-0 hover:bg-gray-100 transition"
            >
              <div className="flex justify-evenly items-center gap-4 w-[27%]">
                <input type="checkbox" />
                <span>{index + 1}</span>
              </div>
              <div className="w-[30%] text-center font-medium">
                {phoneNoItem.phoneNumber}
              </div>
              <div className="w-[30%] text-center font-medium">
                {phoneNoItem.formfield}
              </div>
              <div className="w-[19%] text-left flex gap-1 justify-evenly items-center">
                <button
                  onClick={() => {
                    setFormTypeValue(phoneNoItem.formfield);
                    setName(phoneNoItem.phoneNumber);
                    setUpdatingMode({
                      isUpdatingModeOn: true,
                      phoneNoData: phoneNoItem,
                    });
                  }}
                >
                  <MdEdit className="text-[#1E2D2B] cursor-pointer" size={16} />
                </button>
                <button onClick={() => onDelete(phoneNoItem)}>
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
  );
};

export default PhoneNo;
