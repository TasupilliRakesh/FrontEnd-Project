import React, { useEffect } from "react";
import { useState } from "react";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import formTypes from "../../utils/formTypes";
import { useDispatch, useSelector } from "react-redux";
import statusCodes from "../../utils/statusCodes";
import {
  fetchReference,
  postReference,
  deleteReference,
  updateReference,
} from "../../redux/reducers/RoomFacilitiesReducers/referenceSlice";

const Reference = () => {
  const [name, setName] = useState("");
  const [formTypeValue, setFormTypeValue] = useState("");
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  const dispatch = useDispatch();
  const { fetchData, postData, putData, deleteData } = useSelector(
    (state) => state.rootReducer.referenceReducer
  );
  const { fetchReferenceData, referenceDataFetchStatus } = fetchData;
  const { postReferenceData, referenceDataPostStatus } = postData;
  const { putReferenceData, referenceDataPutStatus } = putData;
  const { deleteReferenceData, referenceDataDeleteStatus } = deleteData;

  useEffect(() => {
    getData();
  }, [dispatch]);

  const getData = () => {
    dispatch(fetchReference());
  };

  useEffect(() => {
    if (referenceDataPostStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [referenceDataPostStatus]);

  useEffect(() => {
    if (referenceDataPutStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [referenceDataPutStatus]);

  useEffect(() => {
    if (referenceDataDeleteStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [referenceDataDeleteStatus]);

  const onClickSave = () => {
    if (updatingMode.isUpdatingModeOn) {
      const result = confirm(`Do you want to update reference details?`);
      if (result) {
        const formData = {
          formfield: formTypeValue,
          referenceName: name,
          referenceId: updatingMode.referenceData.referenceId,
        };
        dispatch(updateReference(formData));
      }
      setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
    } else {
      const result = confirm(`Do you want to add ${name} to the reference?`);
      if (result) {
        const formData = {
          referenceName: name,
          formfield: formTypeValue,
        };
        dispatch(postReference(formData));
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

  const onDelete = (referenceItem) => {
    const result = confirm(
      `Do you want to delete the ${referenceItem.referenceName} from references?`
    );
    if (result) {
      dispatch(deleteReference(referenceItem.referenceId));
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
      <div className="sm:flex text-center justify-center p-1 items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
        <h1 className="w-[165px] sm:w-[159px] lg:w-[119px] sm:text-[17px] lg:text-[18.9px] font-semibold">
          Reference
        </h1>
        <input
          id="name"
          name="name"
          type="text"
          value={name}
          onChange={handleNameChange}
          placeholder="Eg: Instagram"
          // required
          className="w-full border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[35px] sm:h-[41px] lg:h-[47px] lg:w-[500px]"
          // focus:outline-none focus:ring-2 focus:ring-gray-400
        />
      </div>
      <div className="sm:flex text-center justify-center p-1 align-items-center mt-4">
        <h1 className="w-[165px] sm:w-[159px] lg:w-[140px] sm:text-[17px] lg:text-[18.9px] font-semibold">
          Form Type
        </h1>
        <select
          value={formTypeValue}
          onChange={(e) => {
            setFormTypeValue(e.target.value);
          }}
          className="border-2 border-gray-300 rounded text-[11px] sm:text-sm py-2 focus:outline-none h-[37px] sm:h-[39px] lg:h-[41px] w-full lg:w-[500px]"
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

      <div className="p-4 w-full flex flex-col gap-4  overflow-auto">
        <div className="w-full sm:w-[79%] lg:w-[50%] m-auto sm:overflow-x-auto overflow-x-auto lg:overflow-visible">
          <div className="min-w-[500px]">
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
                Reference
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Form Type
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Action
              </div>
            </div>
            <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto text-black">
              {fetchReferenceData &&
                Array.isArray(fetchReferenceData) &&
                fetchReferenceData.length > 0 &&
                fetchReferenceData.map((referenceItem, index) => (
                  <div
                    key={referenceItem.referenceId}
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
                      {referenceItem.referenceName}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {referenceItem.formfield}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px] flex justify-evenly"
                    >
                      <button
                        onClick={() => {
                          setFormTypeValue(referenceItem.formfield);
                          setName(referenceItem.referenceName);
                          setUpdatingMode({
                            isUpdatingModeOn: true,
                            referenceData: referenceItem,
                          });
                        }}
                      >
                        <MdEdit
                          className="text-[#1E2D2B] cursor-pointer"
                          size={16}
                        />
                      </button>
                      <MdDelete
                        className="text-[#F5002F] cursor-pointer"
                        size={16}
                        onClick={() => onDelete(referenceItem)}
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

export default Reference;
