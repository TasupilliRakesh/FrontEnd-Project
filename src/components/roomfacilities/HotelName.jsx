import React, { useEffect } from "react";
import { useState } from "react";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import Switch from "react-switch";
import {
  fetchServices,
  postServices,
  deleteServices,
  updateServices,
} from "../../redux/reducers/RoomFacilitiesReducers/servicesSlice";
import {
  fetchHotelnameType,
  postHotelnameType,
  updateHotelnameType,
  deleteHotelnameType,
} from "../../redux/reducers/RoomFacilitiesReducers/hotelnameTypeSlice";
import { useDispatch, useSelector } from "react-redux";
import statusCodes from "../../utils/statusCodes";

const HotelName = () => {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState();
  const [isChecked, setIsChecked] = useState(false);
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  const dispatch = useDispatch();
  const { fetchData, postData, putData, deleteData } = useSelector(
    (state) => state.rootReducer.servicesReducer
  );
  const { fetchServicesData, servicesDataFetchStatus } = fetchData;
  const { postServicesData, servicesDataPostStatus } = postData;
  const { putServicesData, servicesDataPutStatus } = putData;
  const { deleteServicesData, servicesDataDeleteStatus } = deleteData;

  useEffect(() => {
    getData2();
  }, [dispatch]);

  const getData2 = () => {
    dispatch(fetchHotelnameType());
  };
  // const dispatch = useDispatch();
  const {
    fetchData: fetchData2,
    postData: postData2,
    putData: putData2,
    deleteData: deleteData2,
  } = useSelector((state) => state.rootReducer.hotelnameTypeReducer);
  const { fetchHotelnameTypeData, hotelnameTypeDataFetchStatus } = fetchData2;
  const { postHotelnameTypeData, hotelnameTypeDataPostStatus } = postData2;
  const { putHotelnameTypeData, hotelnameTypeDataPutStatus } = putData2;
  const { deleteHotelnameTypeData, hotelnameTypeDataDeleteStatus } =
    deleteData2;

  const roles = [
    { id: 1, name: "Ac" },
    { id: 2, name: "Non-Ac" },
    { id: 3, name: "Ac" },
    { id: 4, name: "Ac" },
    { id: 5, name: "Non-Ac" },
    { id: 6, name: "Ac" },
  ];
  // useEffect(() => {
  //   getData();
  // }, [dispatch]);

  // const getData = () => {
  //   dispatch(fetchServices());
  // };

  useEffect(() => {
    if (hotelnameTypeDataPostStatus === statusCodes.SUCCESS) {
      getData2();
    }
  }, [hotelnameTypeDataPostStatus]);

  useEffect(() => {
    // console.log("updating put status", timeTypeDataPutStatus);
    if (hotelnameTypeDataPutStatus === statusCodes.SUCCESS) {
      getData2();
    }
  }, [hotelnameTypeDataPutStatus]);

  useEffect(() => {
    if (hotelnameTypeDataDeleteStatus === statusCodes.SUCCESS) {
      getData2();
    }
  }, [hotelnameTypeDataDeleteStatus]);

  const onClickSave = () => {
    if (updatingMode.isUpdatingModeOn) {
      const result = confirm(`Do you want to update the service details?`);
      if (result) {
        dispatch(
          updateHotelnameType({
            hotelId: updatingMode.hotelData.id,
            amount: Number(amount),
            hotelName: name,
            calculationToggle: isChecked,
          })
        );
      }
      setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
    } else {
      const result = confirm(`Do you want to add ${name} to the services ?`);
      if (result) {
        const postRoomJSON = {
          hotelName: name,
          calculationToggle: isChecked,
          // amount: isChecked ? (amount ? Number(amount) : 0) : null,
          amount: amount ? Number(amount) : 0,
        };
        dispatch(postHotelnameType(postRoomJSON));
      }
    }
    setName("");
    setAmount("");
    setIsChecked(false);
  };
  const handleNameChange = (e) => {
    const value = e.target.value;
    // if (/^[A-Za-z ]*$/.test(value)) {
    //   setName(value);
    // }
    setName(value);
  };

  const onDelete = (hotelnameItem) => {
    const result = confirm(
      `Do you want to delete ${hotelnameItem.hotelName} from services?`
    );
    if (result) {
      dispatch(deleteHotelnameType(hotelnameItem.id));
    }
  };
  return (
    <div>
      <div className="mb-3 sm:flex text-center justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
        <h1 className="w-[165px] sm:w-[219px] lg:w-[161px] text-[13px] sm:text-[15.7px] lg:text-[17.9px] font-semibold">
          Hotel Name <span className="text-red-500">*</span>
        </h1>
        <input
          id="name"
          name="name"
          type="text"
          value={name}
          onChange={handleNameChange}
          placeholder="Eg: Novotel"
          required
          className="w-full border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[25px] sm:h-[31px] lg:h-[33px] lg:w-[500px]"
          // focus:outline-none focus:ring-2 focus:ring-gray-400
        />
      </div>
      <div className="flex items-center justify-center mx-auto flex-wrap">
        <div className="flex items-center justify-center mr-10">
          <h1 className="mr-3 text-[13px] sm:text-[17px] lg:text-[18.9px] font-semibold">
            Calculation <span className="text-red-500">*</span>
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
        </div>
        {/* <div
          className={`flex items-center justify-center ${
            isChecked ? "visible" : "invisible"
          }`}
        > */}
        <h1 className="mr-3 text-[13px] sm:text-[17px] lg:text-[18.9px] font-semibold">
          Amount <span className="text-red-500">*</span>
        </h1>
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Eg: 100"
          required
          className=" border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[25px] sm:h-[31px] lg:h-[33px]"
          // focus:outline-none focus:ring-2 focus:ring-gray-400
        />
        {/* </div> */}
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
                Service Name
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Calculation
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Amount
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Action
              </div>
            </div>
            <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto text-black">
              {fetchHotelnameTypeData &&
                Array.isArray(fetchHotelnameTypeData) &&
                fetchHotelnameTypeData.map((hotelnameItem, index) => (
                  <div
                    key={index}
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
                      {hotelnameItem.hotelName}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      <Switch
                        checked={hotelnameItem.calculationToggle}
                        onChange={() => setIsChecked((prev) => !prev)}
                        uncheckedIcon={false}
                        checkedIcon={false}
                        width={40}
                        height={20}
                        handleDiameter={14}
                        className="shadow-lg"
                        disabled
                      />
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {hotelnameItem.amount !== null
                        ? hotelnameItem.amount
                        : "-"}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px] flex justify-evenly"
                    >
                      <button
                        onClick={() => {
                          setName(hotelnameItem.hotelName);
                          setUpdatingMode({
                            isUpdatingModeOn: true,
                            hotelData: hotelnameItem,
                          });
                          setIsChecked(hotelnameItem.calculationToggle);
                          setAmount(hotelnameItem.amount);
                        }}
                      >
                        <MdEdit
                          className="text-[#1E2D2B] cursor-pointer"
                          size={16}
                        />
                      </button>
                      <button onClick={() => onDelete(hotelnameItem)}>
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

export default HotelName;
