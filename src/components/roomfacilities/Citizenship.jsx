import React, { useEffect, useRef } from "react";
import { useState } from "react";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import * as XLSX from "xlsx";
import {
  fetchCitizenship,
  postCitizenship,
  deleteCitizenship,
  updateCitizenship,
} from "../../redux/reducers/RoomFacilitiesReducers/citizenshipSlice";
import { useDispatch, useSelector } from "react-redux";
import formTypes from "../../utils/formTypes";
import statusCodes from "../../utils/statusCodes";

const Citizen = () => {
  const [file, setFile] = useState("");
  const [citizenshipName, setCitizenshipName] = useState("");
  const [formTypeValue, setFormTypeValue] = useState("");
  const dispatch = useDispatch();
  const fileRef = useRef(null);
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  const { fetchData, postData, putData, deleteData } = useSelector(
    (state) => state.rootReducer.citizenshipReducer
  );
  const { fetchCitizenshipData, citizenshipDataFetchStatus } = fetchData;
  const { postCitizenshipData, citizenshipDataPostStatus } = postData;
  const { putCitizenshipData, citizenshipDataPutStatus } = putData;
  const { deleteCitizenshipData, citizenshipDataDeleteStatus } = deleteData;

  const getData = () => {
    dispatch(fetchCitizenship());
  };

  useEffect(() => {
    getData();
  }, [dispatch]);

  useEffect(() => {
    if (citizenshipDataPostStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [citizenshipDataPostStatus]);

  useEffect(() => {
    if (citizenshipDataPutStatus === statusCodes.SUCCESS) {
      getData();
    }
    if (citizenshipDataPutStatus === statusCodes.ERROR) {
      alert(putCitizenshipData);
    }
  }, [citizenshipDataPutStatus]);

  useEffect(() => {
    if (citizenshipDataDeleteStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [citizenshipDataDeleteStatus]);

  const readExcelFile = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (event) => {
        try {
          const data = new Uint8Array(event.target.result);
          const workbook = XLSX.read(data, { type: "array" });

          const sheetName = workbook.SheetNames[0];
          const sheet = workbook.Sheets[sheetName];

          const jsonData = XLSX.utils.sheet_to_json(sheet, { defval: "" });
          resolve(jsonData); // ✅ Return the jsonData
        } catch (error) {
          reject(error);
        }
      };

      reader.onerror = (error) => reject(error);
      reader.readAsArrayBuffer(file);
    });
  };
  const getDataFromExcel = async () => {
    try {
      const jsonData = await readExcelFile(file);
      return jsonData; // ✅ You will get your desired JSON data here
    } catch (error) {
      // console.error("Error reading file:", error);
    }
  };

  const onDelete = (citizenshipItem) => {
    const result = confirm(
      `Do you want to delete ${citizenshipItem.countryName} from citizenship types?`
    );
    if (result) {
      dispatch(deleteCitizenship(citizenshipItem.citizenshipId));
    }
  };

  const onSave = async () => {
    if (updatingMode.isUpdatingModeOn) {
      const result = confirm(`Do you want to update citizenship details?`);
      if (result) {
        dispatch(
          updateCitizenship({
            countryName: citizenshipName,
            formfield: formTypeValue,
            id: updatingMode.citizenshipData.citizenshipId,
          })
        );
      }
      setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
    } else {
      const result = confirm(`Do you want to add data to citizenship type?`);
      if (result) {
        const postRoomJSON = await getDataFromExcel();
        dispatch(postCitizenship(postRoomJSON));
      }
    }
    setFile("");
    fileRef.current.value = "";
    setCitizenshipName("");
    setFormTypeValue("");
  };
  const roles = [
    { id: 1, name: "Ac" },
    { id: 2, name: "Non-Ac" },
    { id: 3, name: "Ac" },
    { id: 4, name: "Ac" },
    { id: 5, name: "Non-Ac" },
    { id: 6, name: "Ac" },
  ];
  return (
    <div>
      {!updatingMode.isUpdatingModeOn && (
        <div className="sm:flex text-center justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
          <h1 className="w-full sm:w-[61px] lg:w-[120px] text-[18px] sm:text-[19.1px] lg:text-[19.9px] font-semibold">
            Citizenship <span className="text-red-500">*</span>
          </h1>
          <input
            ref={fileRef}
            type="file"
            accept=".xls,.xlsx,image/*"
            onChange={(e) => setFile(e.target.files[0])}
            required
            className="border-2 border-gray-300 rounded text-[11px] sm:text-sm px-1 py-2 focus:outline-none w-[170px] sm:w-[250px] lg:w-[450px]"
          />
        </div>
      )}
      {updatingMode.isUpdatingModeOn && (
        <>
          <div className="sm:flex text-center justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
            <h1 className="w-full sm:w-[141px] lg:w-[153px] text-[15px] sm:text-[18.1px] lg:text-[19.9px] font-semibold">
              Citizenship <span className="text-red-500">*</span>
            </h1>
            <input
              value={citizenshipName}
              onChange={(e) => {
                setCitizenshipName(e.target.value);
              }}
              className="border-2 border-gray-300 rounded text-[11px] sm:text-sm px-1 py-2 focus:outline-none h-[37px] sm:h-[39px] lg:h-[41px] w-[170px] sm:w-[250px] lg:w-[450px]"
            />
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
              className="border-2 border-gray-300 rounded text-[11px] sm:text-sm px-1 py-2 focus:outline-none h-[37px] sm:h-[39px] lg:h-[41px] w-[170px] sm:w-[250px] lg:w-[450px]"
            >
              <option value="">-- Select Form Type --</option>
              {formTypes.map((formTypeItem, index) => (
                <option key={index} value={formTypeItem}>
                  {formTypeItem}
                </option>
              ))}
            </select>
          </div>
        </>
      )}
      <div className="m-auto flex justify-center items-center">
        <button
          className="w-[70px] sm:w-[91px] lg:w-[99px] h-[31px] sm:h-[35px] lg:h-[39px] sm:text-[19px] text-[17px] text-[white] bg-[#1E2D2B] mt-9 sm:mt-9 lg:mt-9 rounded-[10px]"
          onClick={onSave}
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
                Citizen
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Form Field
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Action
              </div>
            </div>
            <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto text-black">
              {fetchCitizenshipData &&
                Array.isArray(fetchCitizenshipData) &&
                fetchCitizenshipData?.map((citizenshipItem, index) => (
                  <div
                    key={citizenshipItem.citizenshipId}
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
                      {citizenshipItem.countryName}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {citizenshipItem.formfield}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px] flex justify-evenly"
                    >
                      <button
                        onClick={() => {
                          setCitizenshipName(citizenshipItem.countryName);
                          setFormTypeValue(citizenshipItem.formfield);
                          setUpdatingMode({
                            isUpdatingModeOn: true,
                            citizenshipData: citizenshipItem,
                          });
                        }}
                      >
                        <MdEdit
                          className="text-[#1E2D2B] cursor-pointer"
                          size={16}
                        />
                      </button>
                      <button onClick={() => onDelete(citizenshipItem)}>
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

export default Citizen;
