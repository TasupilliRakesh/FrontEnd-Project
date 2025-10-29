import React, { useEffect } from "react";
import { useState } from "react";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import {
  fetchCompanyType,
  postCompanyType,
  updateCompanyType,
  deleteCompanyType,
} from "../../redux/reducers/RoomFacilitiesReducers/companyTypeSlice";
import { useDispatch, useSelector } from "react-redux";
import { AiOutlineDelete } from "react-icons/ai";
import statusCodes from "../../utils/statusCodes";
import { resetCompanyDetailsSlice } from "../../redux/reducers/RoomFacilitiesReducers/companyTypeSlice"; 

const Company = () => {
  const [name, setName] = useState("");
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  const dispatch = useDispatch();
  const { fetchData, postData, putData, deleteData } = useSelector(
    (state) => state.rootReducer.companyTypeReducer
  );
  const { fetchCompanyTypeData, companyTypeDataFetchStatus } = fetchData;
  const { postCompanyTypeData, companyTypeDataPostStatus } = postData;
  const { putCompanyTypeData, companyTypeDataPutStatus } = putData;
  const { deleteCompanyTypeData, companyTypeDataDeleteStatus } = deleteData;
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
    dispatch(fetchCompanyType());
  };

  useEffect(() => {
    if (companyTypeDataPostStatus === statusCodes.SUCCESS) {
      getData();
    }
    else if (companyTypeDataPostStatus === statusCodes.ERROR) {
      alert(postCompanyTypeData);  
    }
    return () => {
      dispatch(resetCompanyDetailsSlice())
    }
  }, [companyTypeDataPostStatus]);

  useEffect(() => {
    // console.log("updating put status", timeTypeDataPutStatus);
    if (companyTypeDataPutStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [companyTypeDataPutStatus]);

  useEffect(() => {
    if (companyTypeDataDeleteStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [companyTypeDataDeleteStatus]);

  const onClickSave = () => {
    if (updatingMode.isUpdatingModeOn) {
      const result = confirm(
        `Do you want to update ${updatingMode.companyTypeData.companyName} to ${name}?`
      );
      if (result) {
        dispatch(
          updateCompanyType({
            Id: updatingMode.companyTypeData.id,
            companyName: name,
          })
        );
        setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
        setName("");
      }
    } else {
      const result = confirm(`Do you want to add ${name} to the company name?`);
      if (result) {
        const postCompanyJSON = {
          companyName: name,
        };
        dispatch(postCompanyType(postCompanyJSON));
        setName("");
      }
    }
  };

  const onDelete = (companyItem) => {
    const result = confirm(
      `Do you want to delete ${companyItem.companyName} from company name?`
    );
    if (result) {
      dispatch(deleteCompanyType(companyItem.id));
    }
  };

  return (
    <div>
      <div className="sm:flex text-center justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
        <h1 className="w-full sm:w-[159px] lg:w-[119px] sm:text-[17px] lg:text-[18.9px] font-semibold">
          Company Name <span className="text-red-500">*</span>
        </h1>
        <input
          id="name"
          name="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Eg: Treebo"
          required
          className="w-full border-2 border-gray-300 rounded text-[11px] sm:text-sm px-1 py-2 focus:outline-none h-[35px] sm:h-[41px] lg:h-[47px] lg:w-[500px]"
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
                Company Name
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Action
              </div>
            </div>
            <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto text-black">
              {fetchCompanyTypeData &&
                Array.isArray(fetchCompanyTypeData) &&
                fetchCompanyTypeData.map((companyItem, index) => (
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
                      {companyItem.companyName}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px] flex justify-evenly"
                    >
                      <button
                        onClick={() => {
                          setName(companyItem.companyName);
                          setUpdatingMode({
                            isUpdatingModeOn: true,
                            companyTypeData: companyItem,
                          });
                        }}
                      >
                        <MdEdit
                          className="text-[#1E2D2B] cursor-pointer"
                          size={16}
                        />
                      </button>
                      <button onClick={() => onDelete(companyItem)}>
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

export default Company;
