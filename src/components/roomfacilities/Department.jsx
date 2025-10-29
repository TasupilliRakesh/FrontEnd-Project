import React, { useEffect } from "react";
import { useState } from "react";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";

import {
  fetchDepartment,
  postDepartment,
  deleteDepartment,
  updateDepartment,
} from "../../redux/reducers/RoomFacilitiesReducers/departmentSlice";
import { useDispatch, useSelector } from "react-redux";
import statusCodes from "../../utils/statusCodes";

const Department = () => {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [category, setCategory] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  const dispatch = useDispatch();
  const { fetchData, postData, putData, deleteData } = useSelector(
    (state) => state.rootReducer.departmentReducer
  );
  const { fetchDepartmentData, departmentDataFetchStatus } = fetchData;
  const { postDepartmentData, departmentDataPostStatus } = postData;
  const { putDepartmentData, departmentDataPutStatus } = putData;
  const { deleteDepartmentData, departmentDataDeleteStatus } = deleteData;
  const roles = [
    { id: 1, name: "Ac" },
    { id: 2, name: "Non-Ac" },
    { id: 3, name: "Ac" },
    { id: 4, name: "Ac" },
    { id: 5, name: "Non-Ac" },
    { id: 6, name: "Ac" },
  ];
  useEffect(() => {
    getData();
  }, [dispatch]);

  const getData = () => {
    dispatch(fetchDepartment());
  };

  useEffect(() => {
    if (departmentDataPostStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [departmentDataPostStatus]);

  useEffect(() => {
    if (departmentDataPutStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [departmentDataPutStatus]);

  useEffect(() => {
    if (departmentDataDeleteStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [departmentDataDeleteStatus]);

  const onClickSave = () => {
    if (updatingMode.isUpdatingModeOn) {
      const result = confirm(`Do you want to update department details?`);
      if (result) {
        dispatch(
          updateDepartment({
            departmentName: department,
            categoryName: category,
            subcategoryName: subCategory,
            id: updatingMode.departmentData.id,
          })
        );
      }
      setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
    } else {
      const result = confirm(
        `Do you want to add the details to the department ?`
      );
      if (result) {
        const postDepartmentJSON = {
          departmentName: department,
          categoryName: category,
          subcategoryName: subCategory,
        };
        dispatch(postDepartment(postDepartmentJSON));
      }
    }
    setDepartment("");
    setCategory("");
    setSubCategory("");
  };

  const onDelete = (departmentItem) => {
    const result = confirm(`Do you want to delete item from department?`);
    if (result) {
      dispatch(deleteDepartment(departmentItem.id));
    }
  };

  return (
    <div>
      <div className="mb-3 sm:flex text-center justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
        <h1 className="w-full sm:w-[199px] lg:w-[151px] text-[13px] sm:text-[17px] lg:text-[18.9px] font-semibold">
          Department <span className="text-red-500">*</span>
        </h1>
        <input
          id="name"
          name="name"
          type="text"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          placeholder="Eg: House Keeping"
          required
          className="w-full border-2 border-gray-300 rounded text-[11px] sm:text-sm px-1 py-2 focus:outline-none h-[25px] sm:h-[31px] lg:h-[33px] lg:w-[500px]"
          // focus:outline-none focus:ring-2 focus:ring-gray-400
        />
      </div>
      <div className="mb-3 sm:flex text-center justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-4 w-fit">
        <h1 className="w-full sm:w-[199px] lg:w-[151px] text-[13px] sm:text-[17px] lg:text-[18.9px] font-semibold">
          Category <span className="text-red-500">*</span>
        </h1>
        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Eg: Goods"
          required
          className="w-full border-2 border-gray-300 rounded text-[11px] sm:text-sm px-1 py-2 focus:outline-none h-[25px] sm:h-[31px] lg:h-[33px] lg:w-[500px]"
          // focus:outline-none focus:ring-2 focus:ring-gray-400
        />
      </div>
      <div className="mb-3 sm:flex text-center justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-4 w-fit">
        <h1 className="w-full sm:w-[199px] lg:w-[151px] text-[13px] sm:text-[17px] lg:text-[18.9px] font-semibold">
          Subcategory Name <span className="text-red-500">*</span>
        </h1>
        <input
          value={subCategory}
          onChange={(e) => setSubCategory(e.target.value)}
          placeholder="Eg: Services"
          required
          className="w-full border-2 border-gray-300 rounded text-[11px] sm:text-sm px-1 py-2 focus:outline-none h-[25px] sm:h-[31px] lg:h-[33px] lg:w-[500px]"
        />
      </div>
      <div className="m-auto flex justify-center items-center">
        <button
          className="w-[70px] sm:w-[91px] lg:w-[99px] h-[31px] sm:h-[35px] lg:h-[39px] sm:text-[19px] text-[17px] text-[white] bg-[#1E2D2B] mt-4 rounded-[10px]"
          onClick={onClickSave}
        >
          Save
        </button>
      </div>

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
                Department
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Category
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                SubCategory
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Action
              </div>
            </div>
            <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto text-black">
              {fetchDepartmentData &&
                Array.isArray(fetchDepartmentData) &&
                fetchDepartmentData.length > 0 &&
                fetchDepartmentData.map((departmentItem, index) => (
                  <div
                    key={departmentItem.id}
                    className="flex items-center justify-between py-3 border-b last:border-b-0 hover:bg-gray-100 transition"
                  >
                    <div
                      className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-4 w-[99px] shrink-0
  text-center"
                    >
                      <input type="checkbox" />
                      <span className="text-[11px] sm:text-[13px] lg:text-[18px]">
                        {index + 1}
                      </span>
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {departmentItem.departmentName}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {departmentItem.categoryName}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {departmentItem.subcategoryName}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px] flex justify-evenly"
                    >
                      <button
                        onClick={() => {
                          setDepartment(departmentItem.departmentName);
                          setCategory(departmentItem.categoryName);
                          setSubCategory(departmentItem.subcategoryName);
                          setUpdatingMode({
                            isUpdatingModeOn: true,
                            departmentData: departmentItem,
                          });
                        }}
                      >
                        <MdEdit
                          className="text-[#1E2D2B] cursor-pointer"
                          size={16}
                        />
                      </button>
                      <button onClick={() => onDelete(departmentItem)}>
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

export default Department;
