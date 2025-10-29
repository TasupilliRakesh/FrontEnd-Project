import { HiArrowCircleLeft, HiArrowSmDown, HiArrowSmUp } from "react-icons/hi";
import { useEffect, useState } from "react";

// import   Traffic from   "../../../assets/Traffic.png";
// import User   from   "../../../assets/User.png";
// import Sale from "../../../assets/Sale.png";
// import Performance from "../../../assets/Performance.png";
import { fetchUserHistory } from "../../redux/reducers/userHistory";
import { useDispatch, useSelector } from "react-redux";
// import {fetchAdvanceRecieptSummary } from "../../../redux/reducers/reciepts/advanceSummary";
// import * as XLSX   from   'xlsx';
// import {saveAs   } from 'file-saver';
// import "./TranscationReport.css"
// import {
// fetchRoom ,

// } from "../../../redux/reducers/RoomFacilitiesReducers/roomStatusReducer";
import { useLocation } from "react-router-dom";
export default function AdvanceReciepts() {
  const dispatch = useDispatch();
  // const {fetchData }=useSelector ((states )=>states .rootReducer  .UserHistory   )

  //   const {fetchUserHistoryData ,userHistoryDataFetchMode }=fetchData
  //   console.log ("fetchReservationRecieptReportData ",fetchUserHistoryData )
  //   useEffect (()=>{
  //   dispatch (fetchUserHistoryData ( ));

  //   },[fetchUserHistoryData ]);
  const { fetchData } = useSelector((states) => states.rootReducer.UserHistory);

  const { fetchUserHistoryData, roomAvailabilityDataFetchMode } = fetchData;
  //console.log ("fetchReservationRecieptReportData ",fetchUserHistoryData   )
  const userData = JSON.parse(localStorage.getItem("loginData"));
  //console .log ("details ",userData  ?.userName  ,userData   ?.expiredTime   )

  useEffect(() => {
    dispatch(fetchUserHistory(location?.state?.data?.email));
  }, [fetchUserHistory]);

  // console .log ("Data   ",fetchUserHistoryData .data  ?.balance )
  const location = useLocation();
  const a = location?.state?.data;
  const lastLogout = `${a?.lastLogout[0]}-${a?.lastLogout[1]}-${a?.lastLogout[2]} ${a?.lastLogout[3]}:${a?.lastLogout[4]}`;
  const lastLogin = `${a?.lastLogin[0]}-${a?.lastLogin[1]}-${a?.lastLogin[2]} ${a?.lastLogin[3]}:${a?.lastLogin[4]}`;
  return (
    <div className="min-h-screen ">
      <div className="p-4 pb-40 border-b-2 ">
        <div className="items-center mb-6 ">
          <div className="text-xl sm:text-2xl font-bold flex   md:flex-row gap-x-2 mb-4 md:mb-0 ">
            <div className=" ">
              {/* <HiArrowCircleLeft className =" "/>  */}
            </div>
            <p className="text-[##1E2D2B] m-auto   ">
              User
              <span className="text-red-500   ml-2 ">History </span>
            </p>
          </div>

          <div className=" ">
            <div className="w-full overflow-x-auto   ">
              <div className="min-w-[1200px] lg:min-w-full   ">
                <div className="bg-[#1E2D2B] text-white rounded-t-md shadow-md border-b border-r flex   justify-center items-center border-l ">
                  <div className="flex-1   text-sm p-3 border-r ">
                    User List :{location?.state?.data?.username}{" "}
                  </div>

                  <div className="flex-1   text-sm   p-3">
                    SHIFT DATE-TIME :{` ${lastLogin} to ${lastLogout} `}{" "}
                  </div>
                </div>

                <div className="bg-white border-2 border-gray-300 rounded-b-xl shadow-md h-[430px] overflow-y-auto mt-4 ">
                  <div className="flex items-center justify-between px-2 py-3 border-b bg-gray-50 text-gray-700 font-semibold text-sm   ">
                    <div className="w-1/12 text-center ">UPI </div>
                    <div className="w-1/12 text-center ">CASH </div>
                    <div className="w-1/6 text-center">CARD </div>
                    <div className="w-1/6 text-center">BANK </div>
                    <div className="w-1/6 text-center ">BALANCE </div>
                    <div className="w-1/6 text-center ">REFUND </div>
                    {/* <div className="w-1/6 text-center "> </div >  */}
                  </div>

                  {/* {Array .isArray (fetchUserHistoryData  .data   )&&fetchUserHistoryData  .data   .map ((row ,i )=>(  */}
                  <div
                    className="flex items-center justify-between px-2 py-3 border-b last:border-b-0 hover:bg-gray-100 transition text-black text-sm"
                    //key ={i }
                  >
                    {/* {console .log ("Wxyz   ",fetchUserHistoryData  .data  .Cash   )}  */}
                    <div className="w-1/12 text-center">
                      {fetchUserHistoryData?.data?.paymentStatus?.UPI || 0}
                    </div>
                    <div className="w-1/12 text-center">
                      {fetchUserHistoryData?.data?.paymentStatus?.Cash || 0}
                    </div>
                    <div className="w-1/6 text-center">
                      {fetchUserHistoryData?.data?.Card || 0}
                    </div>
                    <div className="w-1/6 text-center">
                      {fetchUserHistoryData?.data?.Bank || 0}
                    </div>
                    <div className="w-1/6 text-center  text-[#F5002F]   ">
                      {fetchUserHistoryData?.data?.balance || 0}
                    </div>
                    <div className="w-1/6 text-center">
                      {fetchUserHistoryData?.data?.refund || 0}
                    </div>
                  </div>
                  <div className="flex items-center justify-between px-2 py-3 border-b last:border-b-0 hover:bg-gray-100 transition text-black text-sm">
                    <div className="w-1/6 text-center">
                      CASH :
                      {fetchUserHistoryData?.data?.paymentStatus?.Cash || 0}
                    </div>
                    <div className="w-1/6 text-center   ">
                      {" "}
                      BALANCE :
                      <span className="text-[#F5002F]  ">
                        {fetchUserHistoryData?.data?.balance || 0}
                      </span>
                    </div>
                    <div className="w-1/6 text-center">
                      REFUND AMOUNT : {fetchUserHistoryData?.data?.refund || 0}
                    </div>
                  </div>
                  {/* ))}    */}
                </div>
              </div>
            </div>
          </div>

          <div className=" ">
            <div className="w-full overflow-x-auto  mt-6   ">
              <div className="min-w-[700px] lg:min-w-full   ">
                <div className="bg-[#1E2D2B] text-white rounded-t-md flex items-center shadow-md border-b border-r border-l">
                  <div className="flex-1 text-center text-sm px-6 border-r ">
                    Company{" "}
                  </div>
                  <div className="flex-1 text-center text-sm p-3 border-r ">
                    Booking ID{" "}
                  </div>
                  {/*hidden sm:block */}
                  <div className="flex-1 text-center text-sm p-3 border-r ">
                    Guest Name{" "}
                  </div>
                  {/*hidden md:block */}
                  <div className="flex-1 text-center text-sm px-3 border-r">
                    Room No{" "}
                  </div>
                  <div className="flex-1 text-center text-sm p-3 border-r">
                    Bill Amount{" "}
                  </div>
                  <div className="flex-1 text-center text-sm p-3">
                    Extra Services{" "}
                  </div>
                </div>

                <div className="bg-white border-2 border-gray-300 rounded-b-xl shadow-md h-[430px] overflow-y-auto mt-4 ">
                  {Array.isArray(fetchUserHistoryData?.data?.transactions) &&
                  fetchUserHistoryData?.data?.transcations > 0 ? (
                    fetchUserHistoryData?.data?.transactions.map((row, i) => (
                      <div
                        className="flex items-center justify-between px-2 py-3 border-b last:border-b-0 hover:bg-gray-100 transition text-black text-sm"
                        key={i}
                      >
                        <div className="w-1/6 text-center">{row.company}</div>
                        <div className="w-1/6 text-center">{row.bookingId}</div>
                        <div className="w-1/6 text-center">{row.guestName}</div>
                        <div className="w-1/6 text-center">
                          {row.roomNumber}
                        </div>
                        <div className="w-1/6 text-center">
                          {row.billAmount}
                        </div>
                        <div className="w-1/6 text-center">
                          {row.extraServices}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-center  py-4   ">
                      No Data Available Here{" "}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
