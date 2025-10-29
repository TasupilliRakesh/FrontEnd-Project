import React, { useEffect } from "react";
import { useState } from "react";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import formTypes from "../../utils/formTypes";
import {
  fetchIdProof,
  postIdProof,
  deleteIdProof,
  updateIdProof,
} from "../../redux/reducers/RoomFacilitiesReducers/idProofSlice";
import { useDispatch, useSelector } from "react-redux";
import statusCodes from "../../utils/statusCodes";

const IDProof = () => {
  const [name, setName] = useState("");
  const [formTypeValue, setFormTypeValue] = useState("");
  // const [idType, setIdType] = useState("");
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  const dispatch = useDispatch();
  const { fetchData, postData, putData, deleteData } = useSelector(
    (state) => state.rootReducer.idProofReducer
  );
  const { fetchIdProofData, idProofDataFetchStatus } = fetchData;
  const { postIdProofData, idProofDataPostStatus } = postData;
  const { putIdProofData, idProofDataPutStatus } = putData;
  const { deleteIdProofData, idProofDataDeleteStatus } = deleteData;
  useEffect(() => {
    getData();
  }, [dispatch]);

  const getData = () => {
    dispatch(fetchIdProof());
  };

  useEffect(() => {
    if (idProofDataPostStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [idProofDataPostStatus]);

  useEffect(() => {
    if (idProofDataPutStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [idProofDataPutStatus]);

  useEffect(() => {
    if (idProofDataDeleteStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [idProofDataDeleteStatus]);

  const onClickSave = () => {
    if (updatingMode.isUpdatingModeOn) {
      const result = confirm(
        `Do you want to update ${updatingMode.idProofData.idProofType} to ${name} and ${updatingMode.idProofData.formfield} to ${formTypeValue}?`
      );
      if (result) {
        dispatch(
          updateIdProof({
            id: updatingMode.idProofData.id,
            idProofType: name,
            formfield: formTypeValue,
          })
        );
      }
      setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
    } else {
      const result = confirm(`Do you want to add ${name} to the id proof?`);
      if (result) {
        const postRoomJSON = {
          formfield: formTypeValue,
          idProofType: name,
        };
        dispatch(postIdProof(postRoomJSON));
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

  const onDelete = (idProofItem) => {
    const result = confirm(
      `Do you want to delete ${idProofItem.idProofType} from id proofs?`
    );
    if (result) {
      dispatch(deleteIdProof(idProofItem.id));
    }
  };
  // const roles = [
  //   { id: 1, name: "Ac" },
  //   { id: 2, name: "Non-Ac" },
  //   { id: 3, name: "Ac" },
  //   { id: 4, name: "Ac" },
  //   { id: 5, name: "Non-Ac" },
  //   { id: 6, name: "Ac" },
  // ];
  return (
    <div>
      <div className="sm:flex text-center justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
        <h1 className="w-full sm:w-[141px] lg:w-[153px] text-[15px] sm:text-[18.1px] lg:text-[19.9px] font-semibold">
          ID Proof <span className="text-red-500">*</span>
        </h1>
        <input
          id="name"
          name="name"
          type="text"
          value={name}
          onChange={handleNameChange}
          placeholder="Eg: Aadhar"
          required
          className="border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[37px] sm:h-[39px] lg:h-[41px] w-[170px] sm:w-[250px] lg:w-[450px]"
          // focus:outline-none focus:ring-2 focus:ring-gray-400
        />
        {/* <select
        id="idType"
        name="idType"
        value={idType}
        onChange={(e) => setIdType(e.target.value)}
        required
        className="border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[37px] sm:h-[39px] lg:h-[41px] w-[170px] sm:w-[250px] lg:w-[450px]"
      >
        <option value="" disabled>Select ID Type</option>
        <option value="Aadhar">Aadhar</option>
        <option value="Pancard">Pancard</option>
        <option value="VoterID">Voter ID</option>
      </select> */}
      </div>
      <div className="sm:flex text-center justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
        <h1 className="w-full sm:w-[141px] lg:w-[153px] text-[15px] sm:text-[18.1px] lg:text-[19.9px] font-semibold">
          Form Type<span className="text-red-500">*</span>
        </h1>
        <select
          value={formTypeValue}
          onChange={(e) => {
            setFormTypeValue(e.target.value);
          }}
          className="border-2 border-gray-300 rounded text-[11px] sm:text-sm py-2 focus:outline-none h-[37px] sm:h-[39px] lg:h-[41px] w-[170px] sm:w-[250px] lg:w-[450px]"
        >
          <option value="">-- Select Form Type --</option>
          {formTypes.map((formTypeItem, index) => (
            <option key={index} value={formTypeItem}>
              {formTypeItem}
            </option>
          ))}
        </select>
        {/* <select
        id="idType"
        name="idType"
        value={idType}
        onChange={(e) => setIdType(e.target.value)}
        required
        className="border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[37px] sm:h-[39px] lg:h-[41px] w-[170px] sm:w-[250px] lg:w-[450px]"
      >
        <option value="" disabled>Select ID Type</option>
        <option value="Aadhar">Aadhar</option>
        <option value="Pancard">Pancard</option>
        <option value="VoterID">Voter ID</option>
      </select> */}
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
                ID Proof
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                FormType
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Action
              </div>
            </div>
            <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto text-black">
              {fetchIdProofData &&
                Array.isArray(fetchIdProofData) &&
                fetchIdProofData.length > 0 &&
                fetchIdProofData.map((idProofItem, index) => (
                  <div
                    key={idProofItem.id}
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
                      {idProofItem.idProofType}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {idProofItem.formfield}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px] flex justify-evenly"
                    >
                      <button
                        onClick={() => {
                          setName(idProofItem.idProofType);
                          setFormTypeValue(idProofItem.formfield);
                          setUpdatingMode({
                            isUpdatingModeOn: true,
                            idProofData: idProofItem,
                          });
                        }}
                      >
                        <MdEdit
                          className="text-[#1E2D2B] cursor-pointer"
                          size={16}
                        />
                      </button>
                      <button onClick={() => onDelete(idProofItem)}>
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

export default IDProof;
