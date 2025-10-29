import { useState } from "react";
import { MdEdit } from "react-icons/md";

import { MdDelete } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import statusCodes from "../../utils/statusCodes";
import {
  fetchpaymentStatus,
  postpaymentStatus,
  updatepaymentStatus,
  deletepaymentStatus,
} from "../../redux/reducers/RoomFacilitiesReducers/paymentStatus";
import { useEffect } from "react";
const PaymentStatus = () => {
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
    (state) => state.rootReducer.paymentStatus
  );
  const { fetchpaymentStatusData, paymentStatusDataFetchStatus } = fetchData;
  const { postpaymentStatusData, paymentStatusDataPostStatus } = postData;
  const { putpaymentStatusData, paymentStatusDataPutStatus } = putData;
  const { deletepaymentStatusData, paymentStatusDataDeleteStatus } = deleteData;
  const getData = () => {
    dispatch(fetchpaymentStatus());
  };
  useEffect(() => {
    getData();
  }, []);
  useEffect(() => {
    if (paymentStatusDataPostStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [paymentStatusDataPostStatus]);

  useEffect(() => {
    if (paymentStatusDataPutStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [paymentStatusDataPutStatus]);

  useEffect(() => {
    if (paymentStatusDataDeleteStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [paymentStatusDataDeleteStatus]);
  const onClickSave = () => {
    if (updatingMode.isUpdatingModeOn) {
      const result = confirm(
        `Do you want to update ${updatingMode.paymentData.name} to ${name}?`
      );
      if (result) {
        dispatch(
          updatepaymentStatus({
            name,
            id: updatingMode.paymentData.id,
          })
        );
        setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
        setName("");
      }
    } else {
      const result = confirm(
        `Do you want to add ${name} to the payment status type?`
      );
      if (result) {
        const postpaymentStatusJSON = {
          paymentsTypeName: name,
        };
        dispatch(postpaymentStatus(postpaymentStatusJSON));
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
      `Do you want to delete ${payment.name} from payment status type?`
    );
    if (result) {
      dispatch(deletepaymentStatus(payment.id));
    }
  };
  return (
    <div>
      <div className="sm:flex justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
        <h1 className="w-[125px] sm:w-[141px] lg:w-[153px] text-[13px] sm:text-[16.1px] lg:text-[17.9px] font-semibold">
          Payment Status <span className="text-red-500">* </span>
        </h1>
        <input
          id="name"
          name="name"
          type="text"
          value={name}
          onChange={handleNameChange}
          placeholder="Eg: Paid"
          required
          className="border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[31px] sm:h-[33px] lg:h-[41px] w-[150px] sm:w-[250px] lg:w-[450px]"
          //focus:outline-none focus:ring-2 focus:ring-gray-400
        />
      </div>
      <div className="m-auto flex justify-center items-center">
        <button
          className="w-[70px] sm:w-[91px] lg:w-[99px] h-[31px] sm:h-[35px] lg:h-[39px] sm:text-[19px] text-[17px] text-[white] bg-[#1E2D2B] mt-9 sm:mt-9 lg:mt-9 rounded-[10px]"
          onClick={onClickSave}
          id="paymentStatusSave"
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
                Payment Status
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Action
              </div>
            </div>
            <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto text-black">
              {fetchpaymentStatusData &&
                Array.isArray(fetchpaymentStatusData) &&
                fetchpaymentStatusData.map((payment, index) => (
                  <div
                    className="flex items-center justify-between py-3 border-b last:border-b-0 hover:bg-gray-100 transition"
                    key={payment.id}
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
                        id="paymentStatusEdit"
                        className="text-[#1E2D2B] cursor-pointer"
                        size={16}
                        onClick={() => {
                          setName(payment.name);
                          setUpdatingMode({
                            isUpdatingModeOn: true,
                            paymentData: payment,
                          });
                        }}
                      />
                      <MdDelete
                        id="paymentStatusDelete"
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

export default PaymentStatus;

//import React, { useEffect } from "react";
// import { useState } from "react";
// import { MdEdit } from "react-icons/md";
// import { MdDelete } from "react-icons/md";
// import {
//   fetchRoomsType,
//   postRoomsType,
//   deleteRoomsType,
//   //updateRoomsType   ,
// }from   "../../redux/reducers/paymentStatus";
// import { useDispatch, useSelector } from "react-redux";
// //import { AiOutlineDelete } from "react-icons/ai";
// import statusCodes from "../../utils/statusCodes";

// const RoomType = () => {
//   const [name, setName] = useState("");
//   const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
//   const dispatch = useDispatch();
//   const { fetchData, postData, putData, deleteData } = useSelector(
//     (state )=>state.rootReducer.paymentStatus
//   );
//   const { fetchRoomsTypeData, roomsTypeDataFetchStatus } = fetchData;
//   const { postRoomsTypeData   ,roomsTypeDataPostStatus   } = postData;
//   const { putRoomsTypeData, roomsTypeDataPutStatus } = putData;
//   const { deleteRoomsTypeData, roomsTypeDataDeleteStatus } = deleteData;
//   const roles =[
//     { id: 1, name: "Ac" },
//     { id: 2, name: "Non-Ac" },
//     { id: 3, name: "Ac" },
//     { id: 4, name: "Ac" },
//     { id: 5, name: "Ac" },
//     { id: 6, name: "Ac" },
//   ];
//   useEffect(() => {
//     getData();
//   }, [dispatch]);

//   const getData = () => {
//     dispatch(fetchRoomsType());
//   };

//   useEffect(() => {
//     if (roomsTypeDataPostStatus === statusCodes.SUCCESS) {
//       getData();
//     }
//   }, [roomsTypeDataPostStatus]);

//   useEffect(() => {
//     console.log("updating put status", roomsTypeDataPutStatus);
//     if (roomsTypeDataPutStatus === statusCodes.SUCCESS) {
//       getData();
//     }
//   }, [roomsTypeDataPutStatus]);

//   useEffect(() => {
//     if (roomsTypeDataDeleteStatus === statusCodes.SUCCESS) {
//       getData();
//     }
//   }, [roomsTypeDataDeleteStatus]);

//   const onClickSave = () => {
//     if (updatingMode.isUpdatingModeOn) {
//       const result = confirm(
//         `Do you want to update ${updatingMode.roomTypeData.roomType} to ${name}?`
//       );
//       if (result) {
//         dispatch(
//           updateRoomsType({
//             roomId: updatingMode.roomTypeData.roomId,
//             roomType: name,
//           })
//         );
//         setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
//         setName("");
//       }
//     } else {
//       const result = confirm(`Do you want to add ${name} to the room type?`);
//       if (result) {
//         const postRoomJSON = {
//           roomTypeName: name,
//         };
//         dispatch(postRoomsType(postRoomJSON));
//         setName("");
//       }
//     }
//   };

//   const onDelete = (roomTypeItem) => {
//     const result = confirm(
//       `Do you want to delete ${roomTypeItem.roomType} from room types?`
//     );
//     if (result) {
//       dispatch(deleteRoomsType(roomTypeItem.roomId));
//     }
//   };

//   return (
//     <div>
//       <div className="flex justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
//         <h1 className="w-[165px] sm:w-[159px] lg:w-[119px] sm:text-[17px] lg:text-[18.9px] font-semibold">
//           Room Type <span className="text-red-500">*</span>
//         </h1>
//         <input
//           id="name"
//           name="name"
//           type="text"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           placeholder="Eg: AC"
//           required
//           className="w-full border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[35px] sm:h-[41px] lg:h-[47px] lg:w-[500px]"
//           // focus:outline-none focus:ring-2 focus:ring-gray-400
//         />
//       </div>
//       <div className="m-auto flex justify-center items-center">
//         <button
//           className="w-[70px] sm:w-[91px] lg:w-[99px] h-[31px] sm:h-[35px] lg:h-[39px] sm:text-[19px] text-[17px] text-[white] bg-[#1E2D2B] mt-9 sm:mt-9 lg:mt-9 rounded-[10px]"
//           onClick={onClickSave}
//         >
//           Save
//         </button>
//       </div>
//       <div className="p-4 w-full flex flex-col gap-4 items-center">
//         <div className="bg-[#1E2D2B] text-white w-full sm:w-[50%] lg:w-[50%] rounded-full flex items-center justify-between px-6 py-1 sm:py-3 shadow-md">
//           <div className="flex justify-evenly items-center gap-4 w-[27%]">
//             <input type="checkbox" />
//             <span className="text-[11px] sm:text-[15px] lg:text-[18px]">
//               SL
//             </span>
//           </div>
//           <div className="w-[33%] text-[11px] sm:text-[15px] lg:text-[18px] text-center">
//             Role Name
//           </div>
//           <div className="w-[21%] text-[11px] sm:text-[15px] lg:text-[18px] text-center">
//             Action
//           </div>
//         </div>

//         <div className="bg-white border-2 border-gray-300 overflow-y-auto h-[190px] sm:h-[190px] lg:h-[190px] w-full sm:w-[50%] lg:w-[50%] rounded-xl shadow-md mt-4">
//           {Array.isArray(fetchRoomsTypeData) &&
//             fetchRoomsTypeData.map((roomTypeItem, index) => (
//               <div
//                 key={index}
//                 className="flex items-center justify-between px-6 py-3 border-b last:border-b-0 hover:bg-gray-100 transition"
//               >
//                 <div className="flex justify-evenly items-center gap-4 w-[27%]">
//                   <input type="checkbox" />
//                   <span>{index + 1}</span>
//                 </div>
//                 <div className="w-[30%] text-center font-medium">
//                   {roomTypeItem.roomType}
//                 </div>
//                 <div className="w-[19%] text-left flex gap-1 justify-evenly items-center">
//                   <button
//                     onClick={() => {
//                       setName(roomTypeItem.roomType);
//                       setUpdatingMode({
//                         isUpdatingModeOn: true,
//                         roomTypeData: roomTypeItem,
//                       });
//                     }}
//                   >
//                     <MdEdit
//                       className="text-[#1E2D2B] cursor-pointer"
//                       size={16}
//                     />
//                   </button>
//                   <button onClick={() => onDelete(roomTypeItem)}>
//                     <MdDelete
//                       className="text-[#F5002F] cursor-pointer"
//                       size={16}
//                     />
//                   </button>
//                 </div>
//               </div>
//             ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default RoomType   ;
