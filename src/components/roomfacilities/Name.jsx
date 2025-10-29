import React, { useEffect } from "react";
import { useState } from "react";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import formTypes from "../../utils/formTypes";
import { useDispatch, useSelector } from "react-redux";
import statusCodes from "../../utils/statusCodes";
import {
  fetchName,
  postName,
  deleteName,
  updateName,
} from "../../redux/reducers/RoomFacilitiesReducers/nameSlice";

const Name = () => {
  const [name, setName] = useState("");
  const [formTypeValue, setFormTypeValue] = useState("");
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  const dispatch = useDispatch();
  const { fetchData, postData, putData, deleteData } = useSelector(
    (state) => state.rootReducer.nameReducer
  );
  const { fetchNameData, nameDataFetchStatus } = fetchData;
  const { postNameData, nameDataPostStatus } = postData;
  const { putNameData, nameDataPutStatus } = putData;
  const { deleteNameData, nameDataDeleteStatus } = deleteData;

  useEffect(() => {
    getData();
  }, [dispatch]);

  const getData = () => {
    dispatch(fetchName());
  };

  useEffect(() => {
    if (nameDataPostStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [nameDataPostStatus]);

  useEffect(() => {
    if (nameDataPutStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [nameDataPutStatus]);

  useEffect(() => {
    if (nameDataDeleteStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [nameDataDeleteStatus]);

  const onClickSave = () => {
    if (updatingMode.isUpdatingModeOn) {
      const result = confirm(`Do you want to update name details?`);
      if (result) {
        const formData = {
          formfield: formTypeValue,
          name: name,
          nameId: updatingMode.nameData.id,
        };
        dispatch(updateName(formData));
      }
      setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
    } else {
      const result = confirm(`Do you want to add ${name} to the name?`);
      if (result) {
        const formData = {
          name: name,
          formfield: formTypeValue,
        };
        dispatch(postName(formData));
      }
    }
    setName("");
    setFormTypeValue("");
  };

  const onDelete = (nameItem) => {
    const result = confirm(
      `Do you want to delete the ${nameItem.name} from names?`
    );
    if (result) {
      dispatch(deleteName(nameItem.id));
    }
  };

  return (
    <div>
      <div className="flex justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
        <h1 className="w-[55px] sm:w-[61px] lg:w-[73px] text-[18px] sm:text-[19.1px] lg:text-[19.9px] font-semibold">
          Name <span className="text-red-500">*</span>
        </h1>
        <input
          id="name"
          name="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Eg: AC"
          required
          className="border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[31px] sm:h-[33px] lg:h-[41px] w-[170px] sm:w-[250px] lg:w-[450px]"
          // focus:outline-none focus:ring-2 focus:ring-gray-400
        />
      </div>
      <div className="flex justify-center align-items-center mt-4">
        <h1 className="w-[165px] sm:w-[159px] lg:w-[100px] sm:text-[17px] lg:text-[18.9px] font-semibold">
          Form Type
        </h1>
        <select
          value={formTypeValue}
          onChange={(e) => {
            setFormTypeValue(e.target.value);
          }}
          className="ml-4 border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[37px] sm:h-[39px] lg:h-[41px] w-full lg:w-[450px]"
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
            Name
          </div>
          <div className="w-[33%] text-[11px] sm:text-[15px] lg:text-[18px] text-center">
            Form Type
          </div>
          <div className="w-[30%] text-[11px] sm:text-[15px] lg:text-[18px] text-center">
            Action
          </div>
        </div>

        <div className="bg-white border-2 border-gray-300 overflow-y-auto h-[190px] sm:h-[190px] lg:h-[190px] w-full sm:w-[50%] lg:w-[50%] rounded-xl shadow-md mt-4">
          {fetchNameData.map((nameItem, index) => (
            <div
              key={nameItem.id}
              className="flex items-center justify-between px-6 py-3 border-b last:border-b-0 hover:bg-gray-100 transition"
            >
              <div className="flex justify-evenly items-center gap-4 w-[27%]">
                <input type="checkbox" />
                <span>{index + 1}</span>
              </div>
              <div className="w-[30%] text-center font-medium">
                {nameItem.name}
              </div>
              <div className="w-[30%] text-center font-medium">
                {nameItem.formfield}
              </div>
              <div className="w-[30%] flex gap-4 justify-center items-center">
                <button
                  onClick={() => {
                    setFormTypeValue(nameItem.formfield);
                    setName(nameItem.name);
                    setUpdatingMode({
                      isUpdatingModeOn: true,
                      nameData: nameItem,
                    });
                  }}
                >
                  <MdEdit className="text-[#1E2D2B] cursor-pointer" size={16} />
                </button>
                <button onClick={() => onDelete(nameItem)}>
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

export default Name;
