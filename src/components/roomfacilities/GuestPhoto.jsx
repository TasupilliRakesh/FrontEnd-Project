import React, { useEffect, useRef } from "react";
import { useState } from "react";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import formTypes from "../../utils/formTypes";
import Switch from "react-switch";
import {
  fetchPhoto,
  postPhoto,
  deletePhoto,
  updatePhoto,
} from "../../redux/reducers/RoomFacilitiesReducers/photoSlice";
import { useDispatch, useSelector } from "react-redux";
import statusCodes from "../../utils/statusCodes";
const GuestPhoto = () => {
  // const [name, setName] = useState("");
  const [file, setFile] = useState("");
  const [formTypeValue, setFormTypeValue] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  //const roles = [
  //   { id: 1, name: "Ac" },
  //   { id: 2, name: "Non-Ac" },
  //   { id: 3, name: "Ac" },
  //   { id: 4, name: "Ac" },
  //   { id: 5, name: "Non-Ac" },
  //   { id: 6, name: "Ac" },
  // ];
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  const dispatch = useDispatch();
  const { fetchData, postData, putData, deleteData } = useSelector(
    (state) => state.rootReducer.photoReducer
  );
  const { fetchPhotoData, photoDataFetchStatus } = fetchData;
  const { postPhotoData, photoDataPostStatus } = postData;
  const { putPhotoData, photoDataPutStatus } = putData;
  const { deletePhotoData, photoDataDeleteStatus } = deleteData;
  const fileInputRef = useRef(null);
  useEffect(() => {
    getData();
  }, [dispatch]);

  const getData = () => {
    dispatch(fetchPhoto());
  };

  useEffect(() => {
    if (photoDataPostStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [photoDataPostStatus]);

  useEffect(() => {
    if (photoDataPutStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [photoDataPutStatus]);

  useEffect(() => {
    if (photoDataDeleteStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [photoDataDeleteStatus]);

  const onClickSave = () => {
    if (updatingMode.isUpdatingModeOn) {
      const result = confirm(`Do you want to update image details?`);
      if (result) {
        const formData = new FormData();
        formData.append("id", updatingMode.photoData.id);
        formData.append("file", file);
        formData.append("status", isChecked);
        formData.append("formfield", formTypeValue);
        dispatch(updatePhoto(formData));
      }
      setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
    } else {
      const result = confirm(`Do you want to add image to the photo type?`);
      if (result) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("status", isChecked);
        formData.append("formfield", formTypeValue);
        dispatch(postPhoto(formData));
      }
    }
    setFile("");
    setIsChecked(false);
    setFormTypeValue("");
    fileInputRef.current.value = "";
  };

  const onDelete = (photoItem) => {
    const result = confirm(`Do you want to delete the image?`);
    if (result) {
      dispatch(deletePhoto(photoItem.id));
    }
  };
  return (
    <div>
      <div className="flex justify-center items-center gap-1 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
        <h1 className="w-[165px] sm:w-[129px] lg:w-[149px] text-[14.1px] sm:text-[15.9px] lg:text-[19.9px] font-semibold">
          Guest Photo <span className="text-red-500">*</span>
        </h1>
        <Switch
          checked={isChecked}
          onChange={() => setIsChecked((prev) => !prev)}
          uncheckedIcon={false}
          checkedIcon={false}
          width={40}
          height={20}
          handleDiameter={14}
          className="shadow-lg"
        />
        <input
          type="file"
          ref={fileInputRef}
          onChange={(e) => setFile(e.target.files[0])}
          required
          className="w-full border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[35px] sm:h-[41px] lg:h-[47px] sm:w-[279px] lg:w-[430px]"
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
          className="border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[37px] sm:h-[39px] lg:h-[41px] w-full lg:w-[530px]"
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
          className="w-[70px] sm:w-[91px] lg:w-[99px] h-[31px] sm:h-[35px] lg:h-[39px] sm:text-[19px] text-[17px] text-[white] bg-[#1E2D2B] mt-3 rounded-[10px]"
          onClick={onClickSave}
        >
          Save
        </button>
      </div>
      <div className="p-4 w-full flex flex-col gap-4 items-center">
        <div className="bg-[#1E2D2B] text-white w-full sm:w-[50%] lg:w-[50%] rounded-full flex items-center justify-between px-5 py-1 sm:py-3 shadow-md">
          <div className="flex justify-evenly items-center gap-1 sm:gap-3 w-[15%] sm:w-[15%] lg:w-[15%]">
            <input type="checkbox" />
            <span className="text-[9px] sm:text-[15px] lg:text-[18px]">SL</span>
          </div>
          <div className="w-[30%] text-[9px] sm:text-[15px] lg:text-[18px] text-center">
            Images
          </div>
          <div className="w-[30%] text-[9px] sm:text-[15px] lg:text-[18px] text-center">
            Form Type
          </div>
          <div className="w-[25%] text-[9px] sm:text-[15px] lg:text-[18px] text-center">
            Action
          </div>
        </div>
        <div className="bg-white border-2 border-gray-300 overflow-y-auto h-[230px] sm:h-[307px] lg:h-[337px] w-full sm:w-[50%] lg:w-[50%] rounded-xl shadow-md mt-4">
          {fetchPhotoData &&
            Array.isArray(fetchPhotoData) &&
            fetchPhotoData.map((photoItem, index) => {
              return (
                <div
                  key={photoItem.id}
                  className="flex items-center justify-between px-4 py-3 border-b last:border-b-0 hover:bg-gray-100 transition"
                >
                  <div className="flex justify-evenly items-center gap-1 sm:gap-3 w-[15%] sm:w-[15%] lg:w-[15%]">
                    <input type="checkbox" />
                    <span className="text-[9px] sm:text-[15px] lg:text-[18px]">
                      {index + 1}
                    </span>
                  </div>
                  {/* <div className="w-[30%] text-[9px] sm:text-[15px] lg:text-[18px] flex justify-center items-center font-medium">{role.name}</div> */}
                  <div className="w-[49px] sm:w-[75px] lg:w-[87px] h-[49px] sm:h-[75px] lg:h-[87px] flex justify-center items-center font-medium">
                    <img
                      className="w-full h-full"
                      src={photoItem.guestPhotoUrl}
                      alt=""
                    />
                  </div>
                  <div className="w-[30%] text-[9px] sm:text-[15px] lg:text-[18px] text-center">
                    {photoItem.formfield}
                  </div>
                  <div className="w-[25%] text-[9px] sm:text-[15px] lg:text-[18px] text-left flex gap-1 justify-evenly items-center">
                    <button
                      onClick={() => {
                        setIsChecked(photoItem.status);
                        setFormTypeValue(photoItem.formfield);
                        setUpdatingMode({
                          isUpdatingModeOn: true,
                          photoData: { ...photoItem, id: photoItem.id },
                        });
                      }}
                    >
                      <MdEdit
                        className="text-[#1E2D2B] cursor-pointer"
                        size={16}
                      />
                    </button>
                    <button onClick={() => onDelete(photoItem)}>
                      <MdDelete
                        className="text-[#F5002F] cursor-pointer"
                        size={16}
                      />
                    </button>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
};

export default GuestPhoto;
