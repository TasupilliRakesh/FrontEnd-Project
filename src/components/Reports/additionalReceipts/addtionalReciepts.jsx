import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchAdditionalRecieptReport } from "../../../redux/reducers/reciepts/additionalReceipts";
import { fetchAdditionalRecieptSummary } from "../../../redux/reducers/reciepts/AdditionalSummary";
import { HiArrowCircleLeft, HiArrowSmDown, HiArrowSmUp } from "react-icons/hi";
import { FaCalendarAlt, FaAngleDown } from "react-icons/fa";
import DatePicker from "react-multi-date-picker";
import DatePanel from "react-multi-date-picker/plugins/date_panel";
import Traffic from "../../../assets/Traffic.png";
import User from "../../../assets/User.png";
import Sale from "../../../assets/Sale.png";
import cash from "../../../assets/cash.png";
import upi from "../../../assets/upi.jpg";
import bank from "../../../assets/bank.jpg";
import credit from "../../../assets/credit.jpg";
import card from "../../../assets/card.jpg";
import Performance from "../../../assets/Performance.png";
//import "./TranscationReport.css"
import "react-multi-date-picker/styles/layouts/prime.css";
import * as XLSX from "xlsx"; //Import   xlsx   library
import { saveAs } from "file-saver"; //Import   file-saver library
import "./TranscationReport.css";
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
  <p 
  className ={`flex items-center text-sm  text-[${colorCode}] 
  
  `} 
  > 
  {isPositive ? <HiArrowSmUp /> : <HiArrowSmDown />}{" "}
  {Math.abs(percentageChange)}%
  <span className="text-gray-500 text-xs ml-1">
  Since last   month 
  </span >
  </p > 
  )}  */}
      </div>
      <div>
        <img
          className="w-10 h-10 object-contain "
          src={imageSrc}
          alt={altText}
        />
      </div>
    </div>
  );
}

export default function AdditionalPage() {
  const dispatch = useDispatch();
  const { reportData } = useSelector(
    (states) => states.rootReducer.fetchAdditionalServiceReport
  );
  const { data } = reportData;
  useEffect(() => {
    fetchAdditionalRecieptReport();
  }, [fetchAdditionalRecieptReport]);
  //console .log ("fetchAdditionalRecieptReport ",fetchAdditionalRecieptReport )

  const [selectedRanges, setSelectedRanges] = useState([]);
  const [startingDate, setStartingDate] = useState([]);

  const [endingDate, setEndingDate] = useState([]);
  const updateJSON = { startingDate: startingDate, endingDate: endingDate };
  // console.log("updateJSON ", updateJSON);
  useEffect(() => {
    // if (selectedRanges ){
    dispatch(fetchAdditionalRecieptReport(updateJSON));
    // console.log ( "using fetchAdditionalRecieptReport ", fetchAdditionalRecieptReport.data);
    // console .log ("selectedRanges is ",selectedRanges );
    // }
  }, [selectedRanges]);

  //Card  Summary
  const { fetchAdditionalRecieptSummaryData } = useSelector(
    (states) => states.rootReducer.additionalSummary.fetchData
  );
  useEffect(() => {
    dispatch(fetchAdditionalRecieptSummary());
  }, []);
  //   console.log (
  // "fetchAdditionalRecieptSummaryData ",

  //   fetchAdditionalRecieptSummaryData
  //   );

  //Handle
  const handleRangeChange = (d) => {
    setSelectedRanges(d);
    // console.log("selectedRanges ", selectedRanges);

    if (d && d.length === 2) {
      const startDate = d[0] ? d[0].format("YYYY-MM-DD") : "N/A";
      const endDate = d[1] ? d[1].format("YYYY-MM-DD") : "N/A";
      setStartingDate(startDate);
      setEndingDate(endDate);
      // console.log(
      // `Selected Range: Start Date: ${startingDate}, End Date: ${endingDate}`
      // );
    } else if (d && d.length === 1) {
      const startDate = d[0] ? d[0].format("YYYY-MM-DD") : "N/A";
      // console.log(
      // `Selected Range: Start Date: ${startDate}, End Date: Not yet selected`
      // );
    } else {
      // console.log("No complete range selected or range cleared.");
    }
  };
  const exportToExcel = () => {
    const shouldDownload = window.confirm(
      "Do you want to download the Additional Receipt Report?"
    );

    if (!shouldDownload) return;
    const dataToExport = Array.isArray(data)
      ? data.map((row) => ({
          Username: row.userName,
          "Paid Date/Time": row["Date/time"] || "",
          // "Receipt No": row.receiptNo || "",
          "Pay Type": row.serviceType || "",
          "Payment Mode": row.paymentMode || "",
          Amount: row.amount,
        }))
      : [];

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "AdditionalReceipts");
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(
      blob,
      `AdditionalReceipts_Report_${startingDate}_${endingDate}.xlsx`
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
      const updateJSON = {
        startingDate: startingDate,
        endingDate: endingDate,
      };
      // console.log("date is",updateJSON);

      dispatch(fetchAdditionalRecieptReport(updateJSON));
    }
  };

  return (
    <div className="relative min-h-screen ">
      {/* <div className  ="relative min-h-screen " >  */}

      <div className="bg-[#1E2D2B] p-4 pb-40 border-b-2 ">
        <div className="md:flex justify-between items-center mb-6 ">
          <div className="text-xl sm:text-2xl font-bold flex flex-col md:flex-row gap-x-2 mb-4 md:mb-0 ">
            <p className="text-white items-center gap-2">
              {/* <HiArrowCircleLeft className="text-white  "/>  */}
              Additional Receipts{" "}
              <span className="text-red-500 ml-0 md:ml-2">Report </span>
            </p>
          </div>
          <a
            href="#"
            className="block w-[110px] text-center px-4 py-2 mb-1 text-sm text-gray-700 bg-gray-100 hover:text-gray-900 mx-1  lg:hidden "
            role="menuitem"
            onClick={() => handleOptionClick("Annually")}
          >
            Annually
          </a>

          {/* <div className ="relative inline-block text-left "> 
    <div className  ="flex  justify-between " > 
   
    <a 
    href   ="#" 
    className ="lg:block px-4 py-2 text-sm text-gray-700 bg-gray-100 hover:text-gray-900 mx-1  hidden " 
    role   ="menuitem" 
    onClick ={()=>handleOptionClick ('Weekly')} 
    > 
    Weekly 
    </a > 
   
    <a 
    href   ="#" 
    className ="lg:block px-4 py-2 text-sm text-gray-700 bg-gray-100 hover:text-gray-900 mx-1  hidden " 
    role   ="menuitem" 
    onClick = {()=>handleOptionClick ('Monthly')} 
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
    <FaCalendarAlt className="mr-2 h-5 w-5 text-gray-400  sm:block hidden " /> 
    <div 
    // className ="origin-top-left sm:origin-top-right absolute right-0 sm:right-0 mt-9 w-fit rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none " 
    role ="menu" 
    aria-orientation="vertical"
    aria-labelledby="options-menu"
    > 
   
    <DatePicker   
    range 
    onChange ={handleRangeChange } 
    format   ="YYYY-MM-DD" 
    value ={selectedRanges } 
    numberOfMonths ={1 } 
    //className ="inline-flex justify-left   items-center w-[10%] sm:w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 " 
    className  ="wp " 
    //plugins ={[<DatePanel   markFocused   ={true   } />]} 
                      //className="text-[11px] text-black outline-none w-[75px] py-1 px-1" //Adjusted padding for smaller input 
    placeholder ="Click here  and select your  start and end date   " 
    calendarPosition ="bottom-center" 
 
    />  
   
    </div > 
    <FaAngleDown className ="-mr-1 ml-2 h-5 w-5 sm:block hidden " /> 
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
                    className="wp "                   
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
            title="CASH"
            percentageChange={-1}
            value={fetchAdditionalRecieptSummaryData?.CASH || 0}
            imageSrc={cash}
            altText="Traffic "
            colorCode="#31DA6C"
          />
          <StatCard
            title="UPI "
            value={fetchAdditionalRecieptSummaryData?.UPI || 0}
            percentageChange={2}
            imageSrc={upi}
            altText="User "
            colorCode="#FF7530"
          />
          <StatCard
            title="CARD "
            value={fetchAdditionalRecieptSummaryData?.CARD || 0}
            percentageChange={-0.5}
            imageSrc={card}
            altText="Sale "
            colorCode="#FF8A30"
          />
          <StatCard
            title="BANK "
            value={fetchAdditionalRecieptSummaryData?.BANK || 0}
            percentageChange={3}
            imageSrc={bank}
            altText="Performance "
            colorCode="#BBDCD2"
          />
          <StatCard
            title="CREDIT "
            value={fetchAdditionalRecieptSummaryData?.CREDIT || 0}
            percentageChange={3}
            imageSrc={credit}
            altText="Performance "
            colorCode="#BBDCD2"
          />
        </div>
      </div>
      <div className="relative z-10 -mt-24 mx-4 md:mx-auto md:w-[90%] lg:w-[74%] bg-white rounded-lg shadow-lg p-4 ">
        <div className="sm:flex justify-between ">
          <p className="text-lg sm:text-xl lg:text-xl pb-3 font-bold sm:flex gap-2 lg:ml-4 mt-2">
            Additional Receipts <span className="text-red-500">Report </span>
          </p>
          <button
            onClick={exportToExcel}
            className="border-2 rounded-lg text-sm  font-semibold  px-4 mb-1  bg-green-600 "
          >
            Download Form
          </button>
        </div>
        <div className="w-full overflow-x-auto ">
          <div className="min-w-[700px] lg:min-w-full">
            {/* <div className="bg-[#1E2D2B] text-white rounded-t-md flex items-center shadow-md border-b border-r border-l">
  <div className="flex-1 text-center text-sm px-6 border-r ">
  Additional Receipts Report   
  </div > 
  <div className="flex-1 text-center text-sm p-3 border-r "></div>
  <div className="flex-1 text-center text-sm p-3 border-r "></div>
  <div className="flex-1 text-center text-sm px-3 border-r">
  Show   
  </div > 
  <div className="flex-1 text-center text-sm p-3 border-r">
  Excel 
  </div > 
  <div className="flex-1 text-center text-sm p-3">Close</div>
  </div> */}

            <div className="bg-white border-2 border-gray-300 rounded-b-xl shadow-md h-[430px] overflow-y-auto mt-4 ">
              <div className="flex items-center justify-between px-2 py-3 border-b bg-gray-50 text-gray-700 font-semibold text-sm">
                <div className="w-[190px] text-center ">Username </div>
                <div className="w-[110px] text-center ">Paid Date /Time </div>
                {/* <div className="w-[190px] text-center">Receipt No</div> */}
                <div className="w-1/6 text-center">Pay Type </div>
                <div className="w-1/6 text-center ">Payment Mode </div>
                <div className="w-1/6 text-center ">Amount</div>
              </div>
              {Array.isArray(data) && data.length > 0 ? (
                data.map((row, i) => (
                  <div
                    className="flex items-center justify-between px-2 py-3 border-b last:border-b-0 hover:bg-gray-100 transition text-black text-sm"
                    key={i}
                  >
                    <div className="w-[190px] text-center">{row.userName}</div>
                    <div className="w-[110px] text-center">
                      {row["Date/time"]?.split("T")[0]}
                      <br />
                      {row["Date/time"]?.split("T")[1]}
                    </div>
                    {/* <div className="w-[190px] text-center">
                      {row["receiptNo"]}
                    </div> */}
                    <div className="w-1/6 text-center">{row.serviceType}</div>
                    <div className="w-1/6 text-center">{row.paymentMode}</div>
                    <div className="w-1/6 text-center">{row.amount}</div>
                  </div>
                ))
              ) : (
                <p className="py-4 text-center mt-[120px] ">
                  No Data Available Here{" "}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* </div >  */}
    </div>
  );
}
