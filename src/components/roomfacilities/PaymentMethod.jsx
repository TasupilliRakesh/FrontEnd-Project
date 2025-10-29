import { useState } from "react";
import { MdEdit } from "react-icons/md";

import { MdDelete } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import statusCodes from "../../utils/statusCodes";
import {
  fetchpaymentMode,
  postpaymentMode,
  deletepaymentMode,
  updatepaymentsMode,
} from "../../redux/reducers/RoomFacilitiesReducers/paymentMode";
import { useEffect } from "react";
const PaymentMethod = () => {
  const [name, setName] = useState("");
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  const roles = [
    { id: 1, name: "Ac" },
    { id: 2, name: "Non-Ac" },
    { id: 3, name: "Ac" },
    { id: 4, name: "Ac" },
    { id: 5, name: "Non-Ac" },
    { id: 6, name: "Ac" },
  ];
  const dispatch = useDispatch();
  const { fetchData, postData, putData, deleteData } = useSelector(
    (state) => state.rootReducer.paymentMode
  );
  const { fetchpaymentModeData, paymentModeDataFetchMode } = fetchData;
  const { postpaymentModeData, paymentModeDataPostMode } = postData;
  const { putpaymentModeData, paymentModeDataPutMode } = putData;
  const { deletePhoneNoData, paymentModeDataDeleteMode } = deleteData;

  useEffect(() => {
    getData();
  }, [dispatch]);

  const getData = () => {
    dispatch(fetchpaymentMode());
  };

  useEffect(() => {
    if (paymentModeDataPostMode === statusCodes.SUCCESS) {
      getData();
    }
  }, [paymentModeDataPostMode]);

  useEffect(() => {
    if (paymentModeDataPutMode === statusCodes.SUCCESS) {
      getData();
    }
  }, [paymentModeDataPutMode]);

  useEffect(() => {
    if (paymentModeDataDeleteMode === statusCodes.SUCCESS) {
      getData();
    }
  }, [paymentModeDataDeleteMode]);

  const onClickSave = () => {
    if (updatingMode.isUpdatingModeOn) {
      const result = confirm(
        `Do you want to update ${updatingMode.paymentsStatusData.name} to ${name}?`
      );
      if (result) {
        dispatch(
          updatepaymentsMode({
            id: updatingMode.paymentsStatusData.id,
            paymentsType: name,
          })
        );
        setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
        setName("");
      }
    } else {
      const result = confirm(
        `Do you want to add ${name} to the payment methods type?`
      );
      if (result) {
        const postpaymentModeJSON = {
          paymentsTypeName: name,
        };
        dispatch(postpaymentMode(postpaymentModeJSON));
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
  const onDelete = (payment) => {
    const result = confirm(
      `Do you want to delete ${payment.name} from payment methods type?`
    );
    if (result) {
      dispatch(deletepaymentMode(payment.id));
    }
  };
  return (
    <div>
      <div className="sm:flex justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
        <h1 className="w-full sm:w-[151px] lg:w-[153px] text-[13px] sm:text-[15.1px] lg:text-[17.1px] font-semibold">
          Payment Method <span className="text-red-500">*</span>
        </h1>
        <input
          id="name"
          name="name   "
          type="text   "
          value={name}
          onChange={handleNameChange}
          placeholder="Eg: Online"
          required
          className="border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[31px] sm:h-[33px] lg:h-[41px] w-[150px] sm:w-[250px] lg:w-[450px]"
          //focus:outline-none focus:ring-2 focus:ring-gray-400
        />
      </div>
      <div className="m-auto flex   justify-center items-center ">
        <button
          id="paymentMethodSave"
          className="w-[70px] sm:w-[91px] lg:w-[99px] h-[31px] sm:h-[35px] lg:h-[39px] sm:text-[19px] text-[17px] text-[white] bg-[#1E2D2B] mt-9 sm:mt-9 lg:mt-9 rounded-[10px]   "
          onClick={onClickSave}
        >
          Save{" "}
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
                Payment Method
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Action
              </div>
            </div>
            <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto text-black">
              {fetchpaymentModeData &&
                Array.isArray(fetchpaymentModeData) &&
                fetchpaymentModeData.map((payment, index) => (
                  <div
                    key={payment.id}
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
                      {payment.name}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px] flex justify-evenly"
                    >
                      <MdEdit
                        id="paymentMethodEdit"
                        className="text-[#1E2D2B] cursor-pointer"
                        size={16}
                        onClick={() => {
                          setName(payment.name);
                          setUpdatingMode({
                            isUpdatingModeOn: true,
                            paymentsStatusData: payment,
                          });
                        }}
                      />
                      <MdDelete
                        id="paymentMethodDelete"
                        className="text-[#F5002F] cursor-pointer"
                        size={16}
                        onClick={() => onDelete(payment)}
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
export default PaymentMethod;
