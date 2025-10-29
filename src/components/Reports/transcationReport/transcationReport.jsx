//import React from "react";
//import DatePicker   from   "react-multi-date-picker";

// IMPORTANT: Import the library's base styles FIRST
//import "react-multi-date-picker/styles/DatePicker.css";
// If you're using a specific theme, import that too, e.g.:
import "react-multi-date-picker/styles/layouts/prime.css";

// Then, import your custom styles
import "./TranscationReport.css";
//import { HiArrowCircleLeft } from "react-icons/hi";

//import { FaAngleDown, FaCalendarAlt } from "react-icons/fa";

import { HiArrowCircleLeft, HiArrowSmDown, HiArrowSmUp } from "react-icons/hi";
import React, { useState, useEffect } from "react";

import { FaCalendarAlt, FaAngleDown } from "react-icons/fa";
import Traffic from "../../../assets/Traffic.png";
import User from "../../../assets/User.png";
import Sale from "../../../assets/Sale.png";
import cash from "../../../assets/cash.png";
import upi from "../../../assets/upi.jpg";
import bank from "../../../assets/bank.jpg";
import credit from "../../../assets/credit.jpg";
import card from "../../../assets/card.jpg";
import Performance from "../../../assets/Performance.png";
import { useDispatch, useSelector } from "react-redux";
import { fetchTransactionsRecieptsReport } from "../../../redux/reducers/reciepts/transcationReport";
import DatePicker, { DateObject } from "react-multi-date-picker";
//import DatePanel   from   "react-multi-date-picker/plugins/date_panel";
import * as XLSX from "xlsx"; // Import xlsx   library
import { saveAs } from "file-saver"; // Import file-saver library
import { fetchTranscationRecieptSummary } from "../../../redux/reducers/reciepts/transcationSummary";
// import {
// fetchRoom ,

// } from "../../../redux/reducers/RoomFacilitiesReducers/roomStatusReducer";
function StatCard({
  title,
  value,
  percentageChange,
  imageSrc,
  altText,
  colorCode,
}) {
  const isPositive = percentageChange && percentageChange >= 0;
  return (
    <div className="bg-white flex-1 items-center rounded-md shadow-sm flex justify-between pl-4 pr-4 min-w-[10px]">
      <div>
        <p className="text-xs text-gray-500">{title}</p>
        <p className="text-lg font-semibold">{value}</p>
        {/* {percentageChange !== undefined && ( 
  // ${isPositive ? 'text-green-500' : 'text-[#FF7530]'}
  <p className ={`flex items-center text-sm  text-[${colorCode }] 
  
  `} 
  > 
  {isPositive ? <HiArrowSmUp /> : <HiArrowSmDown />} {Math .abs (percentageChange )}% 
  <span className ="text-gray-500 text-xs ml-1">Since last month </span >  
  </p > 
  )}  */}
      </div>
      <div>
        <img
          className="w-10 h-10 object-contain"
          src={imageSrc}
          alt={altText}
        />
      </div>
    </div>
  );
}

export default function AdvanceReciepts() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState("13-04 ");

  // const toggleDropdown = () => {
  //   setIsOpen   (!isOpen   );

  // };

  // const handleOptionClick =(option )=>{
  //   setSelectedOption (option );
  //   setIsOpen   (false );
  // };

  const tableHeaders = [
    "Username   ",
    "Paid Date /Time",
    "Receipt No",
    "Pay Type",
    "Payment Mode",
    "Amount",
    "",
  ];

  // Dummy data for table rows
  const tableData = [
    //{ username: "John Doe", paidDateTime: "2025-06-01 10:00", receiptNo: "R001", payType: "Online", paymentMode: "Card", amount: "$100" },
    // { username: "Jane Smith", paidDateTime: "2025-06-02 11:30", receiptNo: "R002", payType: "Cash", paymentMode: "Cash", amount: "$250" },
    // { username: "Peter Jones", paidDateTime: "2025-06-03 14:00", receiptNo: "R003", payType: "Bank", paymentMode: "Transfer", amount: "$500" },
    // { username: "Alice Brown", paidDateTime: "2025-06-04 09:15", receiptNo: "R004", payType: "Online", paymentMode: "UPI", amount: "$75" },
    // { username: "Bob White", paidDateTime: "2025-06-05 16:45", receiptNo: "R005", payType: "Cash", paymentMode: "Cash", amount: "$300" },
    // { username: "Charlie Green", paidDateTime: "2025-06-06 08:00", receiptNo: "R006", payType: "Online", paymentMode: "Net Banking", amount: "$120" },
    // { username: "Diana Prince", paidDateTime: "2025-06-07 13:20", receiptNo: "R007", payType: "Bank", paymentMode: "Cheque", amount: "$600" },
    // { username: "Bruce Wayne", paidDateTime: "2025-06-08 17:00", receiptNo: "R008", payType: "Online", paymentMode: "Card", amount: "$90" },
    // { username: "Clark Kent", paidDateTime: "2025-06-09 09:45", receiptNo: "R009", payType: "Cash", paymentMode: "Cash", amount: "$180" },
    // { username: "Lois Lane", paidDateTime: "2025-06-10 11:00", receiptNo: "R010", payType: "Online", paymentMode: "UPI", amount: "$45" },
  ];
  const dispatch = useDispatch();
  const { fetchData } = useSelector(
    (states) => states.rootReducer.transcationReciepts
  );

  const { fetchTransactionsRecieptsReportData, roomAvailabilityDataFetchMode } =
    fetchData;
  //dispatch (fetchTransactionsRecieptsReport () )
  useEffect(() => {
    dispatch(fetchTransactionsRecieptsReport());
  }, [fetchTransactionsRecieptsReport]);
  // console.log ("fetchTransactionsRecieptsReportDataHere   ",fetchTransactionsRecieptsReportData )

  const [selectedRanges, setSelectedRanges] = useState([]);
  const [startingDate, setStartingDate] = useState([]);

  const [endingDate, setEndingDate] = useState([]);
  const updateJSON = { startingDate: startingDate, endingDate: endingDate };
  // useEffect (()=>{
  //   if (startingDate && endingDate ){
  //       dispatch (fetchTransactionsRecieptsReport (updateJSON   ));
  //      console .log ("using fetchTransactionsRecieptsReport ",fetchTransactionsRecieptsReport )
  //   }
  //     },[startingDate ,endingDate ]);
  useEffect(() => {
    // if (selectedRanges ){
    dispatch(fetchTransactionsRecieptsReport(updateJSON));
    //  console .log ("using fetchTransactionsRecieptsReport ",fetchTransactionsRecieptsReport .data   )
    //  console.log ("selectedRanges is ",selectedRanges )
    // }
  }, [selectedRanges]);
  const handleRangeChange = (d) => {
    setSelectedRanges(d);
    // console.log ("selectedRanges ",selectedRanges )

    if (d && d.length === 2) {
      const startDate = d[0] ? d[0].format("YYYY-MM-DD") : "N/A";
      const endDate = d[1] ? d[1].format("YYYY-MM-DD") : "N/A";
      setStartingDate(startDate);
      setEndingDate(endDate);
      // console .log (`Selected Range: Start Date: ${startingDate   }, End Date: ${endingDate   }`);
    } else if (d && d.length === 1) {
      const startDate = d[0] ? d[0].format("YYYY-MM-DD") : "N/A";
      // console.log(`Selected Range: Start Date: ${startDate   }, End Date: Not yet selected`);
    } else {
      // console.log("No complete range selected or range cleared.");
    }
  };
  const { fetchTranscationRecieptSummaryData } = useSelector(
    (states) => states.rootReducer.transcationSummary.fetchData
  );
  useEffect(() => {
    dispatch(fetchTranscationRecieptSummary());
  }, []);

  // console .log ("fetchTranscationRecieptSummaryData ",fetchTranscationRecieptSummaryData )
  const exportToExcel = () => {
    const shouldDownload = window.confirm(
      "Do you want to download the Transaction Report?"
    );

    if (!shouldDownload) return;
    const dataToExport = Array.isArray(fetchTransactionsRecieptsReportData.data)
      ? fetchTransactionsRecieptsReportData.data.map((row) => ({
          Username: row.userName,
          "Paid Date/Time": row["Date/time"] || "",
          "Receipt No": row.receiptNo || "",
          "Pay Type": row.serviceType || "",
          "Payment Mode": row.paymentMode || "",
          Amount: row.amount,
        }))
      : [];

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "TransactionReceipts");
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(
      blob,
      `Day Amount Transactions Report ${startingDate}_${endingDate}.xlsx`
    );
  };

  const handleOptionClick = (option) => {
    // setSelectedOption(option );
    // setIsOpen (false );
    if (option === "Annually") {
      const currentYear = new Date().getFullYear();
      const startingDate = `${currentYear}-01-01`;
      const endingDate = `${currentYear}-12-31`;

      // console.log(`Year: ${currentYear} | Start Date: ${startingDate} | End Date: ${endingDate}`);
      const updateJSON = { startingDate: startingDate, endingDate: endingDate };
      // console.log("date is",updateJSON);

      dispatch(fetchTransactionsRecieptsReport(updateJSON));
    }
  };
  return (
    <div className="relative min-h-screen ">
      <div className="bg-[#1E2D2B] p-4 pb-40 border-b-2 ">
        <div className="md:flex justify-between items-center mb-6 ">
          <div className="text-xl sm:text-2xl font-bold flex flex-col md:flex-row gap-x-2 mb-4 md:mb-0 ">
            <p className="text-white items-center gap-2 ">
              {/* <HiArrowCircleLeft className ="text-white "/>  */}
              Day Amount{" "}
              <span className="text-red-500">Transactions Report </span>
            </p>
          </div>
          <a
            href="#"
            className="block px-4 py-2 mb-1 w-[110px] text-center text-sm text-gray-700 bg-gray-100 hover:text-gray-900 mx-1  lg:hidden "
            role="menuitem"
            onClick={() => handleOptionClick("Annually")}
          >
            Annually
          </a>

          {/* <div className ="relative inline-block text-left "> 
  <div className  ="flex  justify-between " > 
 
  <a 
  href ="#" 
  className="lg:block px-4 py-2 text-sm text-gray-700 bg-gray-100 hover:text-gray-900 mx-1  hidden " 
  role="menuitem"
  onClick ={()=>handleOptionClick ('Weekly')} 
  > 
  Weekly 
  </a > 
 
  <a 
  href ="#" 
  className ="lg:block px-4 py-2 text-sm text-gray-700 bg-gray-100 hover:text-gray-900 mx-1  hidden " 
  role="menuitem" 
  onClick= {()=>handleOptionClick ('Monthly')} 
  > 
  Monthly 
  </a > 
 
  <a 
  href ="#" 
  className="lg:block px-4 py-2 text-sm text-gray-700 bg-gray-100 hover:text-gray-900 mx-1  hidden " 
  role="menuitem" 
  onClick ={()=>handleOptionClick ('Annually')} 
  > 
  Annually 
  </a > 
  <div 
  className ="inline-flex justify-center items-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500" 
  type ="button" 
  //onClick ={toggleDropdown } 
  > 
  <FaCalendarAlt className="mr-2 h-5 w-5 text-gray-400 " /> 
  <div 
  // className ="origin-top-left sm:origin-top-right absolute right-0 sm:right-0 mt-9 w-fit rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none " 
  role ="menu" 
  aria-orientation="vertical"
  aria-labelledby="options-menu"
  > 
 
  <DatePicker   
  range 
  onChange ={handleRangeChange } 
  format ="YYYY-MM-DD" 
  value ={selectedRanges } 
  numberOfMonths ={1 } 
  //className ="inline-flex justify-left   items-center w-[10%] sm:w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 " 
  className  ="wp " 
  //plugins ={[<DatePanel   markFocused   ={true   } />]} 
                    //className="text-[11px] text-black outline-none w-[75px] py-1 px-1" //Adjusted padding for smaller input 
  placeholder ="Click here  and select your  start and end date   " 
  calendarPosition ="bottom-right" 
  /> 
 
  </div > 
  <FaAngleDown className ="-mr-1 ml-2 h-5 w-5 " /> 
  </div > 
 
  </div > 
    
  </div >  */}
          <div className="relative inline-block text-left ">
            <div className="flex  justify-between ">
              {/* <a 
    href   ="#" 
    className="lg:block px-4 py-2 text-sm text-gray-700 bg-gray-100 hover:text-gray-900 mx-1  hidden " 
    role="menuitem"
    onClick ={()=>handleOptionClick ('Weekly')} 
    > 
    Weekly 
    </a >  */}

              {/* <a 
    href   ="#" 
    className ="lg:block px-4 py-2 text-sm text-gray-700 bg-gray-100 hover:text-gray-900 mx-1  hidden " 
    role="menuitem" 
    onClick= {()=>handleOptionClick ('Monthly')} 
    > 
    Monthly 
    </a >  */}

              <a
                href="#"
                className="lg:block px-4 py-2 text-sm text-gray-700 bg-gray-100 hover:text-gray-900 mx-1  hidden "
                role="menuitem"
                onClick={() => handleOptionClick("Annually")}
              >
                Annually
              </a>
              <div
                className="inline-flex justify-center items-center w-full rounded-md border border-gray-300 shadow-sm px-1 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                type="button"
                //onClick ={toggleDropdown }
              >
                <FaCalendarAlt className="mr-2 h-5 w-5 text-gray-400 " />
                <div
                  // className ="origin-top-left sm:origin-top-right absolute right-0 sm:right-0 mt-9 w-fit rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none "
                  role="menu"
                  aria-orientation="vertical"
                  aria-labelledby="options-menu"
                >
                  <DatePicker
                    range
                    onChange={handleRangeChange}
                    format="YYYY-MM-DD"
                    value={selectedRanges}
                    numberOfMonths={1}
                    //className ="inline-flex justify-left   items-center w-[10%] sm:w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 "
                    className="wp "
                    //plugins ={[<DatePanel   markFocused   ={true   } />]}
                    //className="text-[11px] text-black outline-none w-[75px] py-1 px-1" //Adjusted padding for smaller input
                    calendarPosition="bottom-center"
                    placeholder="Click here  and select your  start and end date   "
                  />
                </div>
                {/* <FaAngleDown className ="-mr-1 ml-2 h-5 w-5 " />  */}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 px-2 h-[300px] ">
          <StatCard
            title="CASH   "
            value={fetchTranscationRecieptSummaryData.CASH || 0}
            percentageChange={-1}
            imageSrc={cash}
            altText="Traffic "
            colorCode="#31DA6C"
          />
          <StatCard
            title="UPI "
            value={fetchTranscationRecieptSummaryData.UPI || 0}
            percentageChange={2}
            imageSrc={upi}
            altText="User "
            colorCode="#FF7530"
          />
          <StatCard
            title="CARD   "
            value={fetchTranscationRecieptSummaryData.CARD || 0}
            percentageChange={-0.5}
            imageSrc={card}
            altText="Sale "
            colorCode="#FF8A30"
          />
          <StatCard
            title="BANK   "
            value={fetchTranscationRecieptSummaryData.BANK || 0}
            percentageChange={3}
            imageSrc={bank}
            altText="Performance "
            colorCode="#BBDCD2"
          />
          <StatCard
            title="CREDIT "
            value={fetchTranscationRecieptSummaryData.CREDIT || 0}
            percentageChange={3}
            imageSrc={credit}
            altText="Performance "
            colorCode="#BBDCD2"
          />
        </div>
      </div>

      {/* Tables component - Overlapping using negative margin */}
      {/* Positioned below the cards, overlapping with negative margin-top */}
      {/* <div className ="relative z-10 -mt-24 mx-4 md:mx-auto md:w-[90%] lg:w-[74%] bg-white rounded-lg shadow-lg p-4 "> 
  <div className  ="sm:flex   justify-between " > 
  <p className ="text-lg sm:text-xl lg:text-xl pb-3 font-bold sm:flex   gap-2 lg:ml-4 mt-2"> 
  Advance Receipts <span className ="text-red-500">Report </span > 
  </p > 
  <button 
  onClick ={exportToExcel } 
  className  ="border-2 rounded-lg text-sm  font-semibold  px-4  bg-green-600 " > 
  Download Form   
  </button > 
  </div > 
 
 
 
  <div className ="w-full overflow-x-auto "> 
  <div className ="min-w-[700px] lg:min-w-full"> 
 
  <div className="bg-[#1E2D2B] text-white rounded-t-md flex items-center shadow-md border-b border-r border-l"> 
  <div className="flex-1 text-center text-sm px-6 border-r ">Advance Receipt Report </div > 
  <div className="flex-1 text-center text-sm p-3 border-r "></div > 
  <div className="flex-1 text-center text-sm p-3 border-r "></div > 
  <div className="flex-1 text-center text-sm px-3 border-r">Show   </div > 
  <div className="flex-1 text-center text-sm p-3 border-r">Excel </div>
  <div className="flex-1 text-center text-sm p-3">Close</div> 
  </div > 
  
  <div className="bg-white border-2 border-gray-300 rounded-b-xl shadow-md h-[430px] overflow-y-auto mt-4 "> 
 
  <div className="flex items-center justify-between px-2 py-3 border-b bg-gray-50 text-gray-700 font-semibold text-sm">
  <div className="w-1/12 text-center ">Username   </div > 
  <div className="w-1/12 text-center ">Paid Date   /Time   </div > 
  <div className="w-1/6 text-center">Receipt No </div > 
  <div className="w-1/6 text-center">Pay Type   </div > 
  <div className="w-1/6 text-center ">Payment Mode   </div > 
  <div className="w-1/6 text-center ">Amount </div > 
  </div > 
 
  {Array .isArray (fetchTransactionsRecieptsReportData .data   )&&fetchTransactionsRecieptsReportData .data   .map ((row ,i )=>( 
  <div 
  className ="flex items-center justify-between px-2 py-3 border-b last:border-b-0 hover:bg-gray-100 transition text-black text-sm"
  key ={i } 
  > 
  <div className="w-1/12 text-center">{row .userName   }</div > 
  <div className="w-1/12 text-center">{row ["Date/time"] ?.split ("T")[0] }<br />{row ["Date/time"]?.split ("T")[1] }</div>
  <div className="w-1/6 text-center">{ }</div > 
  <div className="w-1/6 text-center">{row .serviceType   }</div > 
  <div className="w-1/6 text-center">{row .paymentMode   }</div > 
  <div className="w-1/6 text-center">{row .amount }</div > 
  </div > 
  ))} 
  </div > 
  </div > 
  </div > 
  
 
  </div >  */}
      <div className="relative z-10 -mt-24 mx-4 md:mx-auto md:w-[90%] lg:w-[74%] bg-white rounded-lg shadow-lg p-4">
        <div className="sm:flex   justify-between ">
          <p className="text-lg sm:text-xl lg:text-xl pb-3 font-bold sm:flex   gap-2 lg:ml-4 mt-2">
            Day Amount{" "}
            <span className="text-red-500">Transactions Report </span>
          </p>
          <button
            onClick={exportToExcel}
            className="border-2 rounded-lg text-sm  font-semibold  px-4  bg-green-600 "
          >
            Download Form
          </button>
        </div>
        <div className="w-full overflow-x-auto   ">
          <div className="min-w-[900px] lg:min-w-[1200px] ">
            {/* min-w or removed for larger screens */}

            {/* <div className="bg-[#1E2D2B] text-white rounded-t-md flex items-center shadow-md border-b border-r border-l">
              <div className="text-center text-sm px-12   border-r">Day Amount Transactions Report   </div > 
              <div className="flex-1 text-center text-sm px-1   border-r sm:block"></div > 
              <div className="flex-1 text-center text-sm p-3 border-r md:block"></div > 
              <div className="flex-1 text-center text-sm p-6 border-r sm:block"></div > 
              <div className="flex-1 text-center text-sm p-3 border-r md:block"></div > 
              <div className="flex-1 text-center text-sm p-6 border-r sm:block"></div > 
              <div className="flex-1 text-center text-sm p-3 border-r">Excel </div>
              <div className="flex-1 text-center text-sm p-3 border-r ">Close </div > 
              <div className="flex-1 text-center text-sm p-6 border-r sm:block"></div > 
              <div className="flex-1 text-center text-sm p-6 border-r sm:block"></div > 
              <div className   ="flex-1 text-center text-sm p-6 sm:block"></div > 
            </div >  */}

            <div className="bg-white border-2 border-gray-300 rounded-b-xl shadow-md h-[430px] overflow-y-auto mt-4">
              <div className="flex items-center justify-between px-2 py-3 border-b bg-gray-50 text-gray-700 font-semibold text-sm">
                <div className="w-1/12 text-center">Room No </div>
                <div className="w-1/12 text-center">Guest Name </div>
                <div className="w-[190px] text-center   ">Company </div>
                <div className="w-1/12 text-center">Paid Date /Time </div>
                <div className="w-1/6 text-center   ">Payment Mode</div>
                <div className="w-1/6 text-center   ">Balance </div>
                <div className="w-1/6 text-center   ">Username </div>
              </div>

              {Array.isArray(fetchTransactionsRecieptsReportData?.data) &&
              fetchTransactionsRecieptsReportData?.data.length > 0 ? (
                fetchTransactionsRecieptsReportData.data.map((row, i) => (
                  <div className="flex items-center justify-between px-2 py-3 border-b bg-gray-50 text-sm">
                    <div className="w-1/12 text-center">{row?.roomNumber} </div>
                    <div className="w-1/12 text-center">{row?.guestName}</div>
                    <div className="w-[190px] text-center   ">
                      {row?.companyName}{" "}
                    </div>
                    <div className="w-1/12 text-center">
                      {row?.checkOutDateTime.split("T")[0]}
                      <br />
                      {row?.checkOutDateTime.split("T")[1]}{" "}
                    </div>
                    <div className="w-1/6 text-center   ">
                      {row?.paymentMode}{" "}
                    </div>
                    <div className="w-1/6 text-center   ">
                      {row?.balanceAmount}{" "}
                    </div>
                    <div className="w-1/6 text-center   ">
                      {row?.loggedUserName}{" "}
                    </div>
                  </div>
                ))
              ) : (
                <p className="py-4 pl-[30px] sm:pl-[130px] lg:pl-[300px] mt-[120px] ">
                  No Data Available Here{" "}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
