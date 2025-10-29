import { HiArrowCircleLeft, HiArrowSmDown, HiArrowSmUp } from "react-icons/hi";
import React, { useEffect, useState } from "react";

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
import { presentroomreciept } from "../../../redux/reducers/reciepts/presentroomrecieptreport";
import { fetchAdditionalRecieptSummary } from "../../../redux/reducers/reciepts/presentroomrecieptsummary";
import "./TranscationReport.css";
import "react-multi-date-picker/styles/layouts/prime.css";
import DatePicker from "react-multi-date-picker";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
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
          <p className ={`flex items-center text-sm  text-[${colorCode   }]
 
          `}
          > 
            {isPositive ? <HiArrowSmUp /> : <HiArrowSmDown />} {Math.abs(percentageChange)}% 
            <span   className ="text-gray-500 text-xs ml-1">Since last   month </span> 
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

export default function TransctionReport() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState("13-04 "); // This seems related to your dropdown, not date picker

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };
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
    (states) => states.rootReducer.presentRoomReceiptReport
  );

  const { presentroomrecieptData, roomAvailabilityDataFetchMode } = fetchData;
  //dispatch (presentroomreciept () )
  useEffect(() => {
    dispatch(presentroomreciept());
  }, [presentroomreciept]);
  // console.log ("presentroomreciept   is data   ",presentroomrecieptData   )

  const [selectedDate, setSelectedDate] = useState(null); // Changed to single date state
  const [startingDate, setStartingDate] = useState([]);
  const [endingDate, setEndingDate] = useState([]);

  const updateJSON = { startingDate: startingDate };
  useEffect(() => {
    // if (selectedRanges ){
    // console.log("date......",updateJSON);
    dispatch(presentroomreciept(updateJSON)); // Use selectedDate
    //  console .log ("using presentroomreciept ",presentroomreciept .data   )
    //  console.log ("selectedDate is ",selectedDate )
    // }
  }, [selectedDate]); // Depend on selectedDate

  const handleRangeChange = (dateObject) => {
    // Renamed parameter to dateObject
    setSelectedDate(dateObject); // Update selectedDate with the single DateObject or null

    // When a date is selected, clear the 'selectedOption' (Weekly, Monthly, Annually)
    setSelectedOption(null); // Or an empty string, depending on your desired initial state for the dropdown button text

    if (dateObject) {
      // If a date is selected (not null   )
      // console.log('Selected date   object:', dateObject   );
      const formattedDate = dateObject.format("YYYY-MM-DD");
      setStartingDate(formattedDate);
      setEndingDate(""); // Clear ending date as it's a single date selection
      // console.log(`Selected single date: ${formattedDate}`);
      dispatch(presentroomreciept({ startDate: formattedDate })); // Dispatch action with the single date
    } else {
      // If the date picker selection is cleared
      setStartingDate("");
      setEndingDate("");
      // console.log('Date picker selection cleared.');
      dispatch(presentroomreciept({})); // Dispatch action to fetch default data or clear existing data
    }
  };

  const handleOptionClick = (option) => {
    setSelectedOption(option);
    setIsOpen(false);
    // When a predefined option (Weekly, Monthly, Annually) is clicked, clear the date picker
    setSelectedDate(null);
    setStartingDate("");
    setEndingDate("");
    // You might want to dispatch an action here based on the selected option
    // e.g., dispatch(presentroomreciept({ period: option }));
    // console.log(`Selected option: ${option}, Date picker cleared.`);
  };

  const { fetchAdditionalRecieptSummaryData } = useSelector(
    (states) => states.rootReducer.presentSummary.fetchData
  );
  useEffect(() => {
    dispatch(fetchAdditionalRecieptSummary());
  }, []);

  // console .log ("fetchAdditionalRecieptSummaryData ",fetchAdditionalRecieptSummaryData )
  const exportToExcel = () => {
    const shouldDownload = window.confirm(
      "Do you want to download the Present Room Transaction Report?"
    );

    if (!shouldDownload) return;
    const dataToExport = Array.isArray(presentroomrecieptData)
      ? presentroomrecieptData.map((row) => ({
          Username: row.userName,
          "Paid Date/Time": row["Date/time"] || "",
          "Receipt No": row.receiptNo || "",
          "Pay Type   ": row.serviceType || "",
          "Payment Mode   ": row.paymentMode || "",
          Amount: row.amount,
          roomNumber: row.roomNumber || "",
          "Company ": row.companyName || "",
          "Advance Amount ": row.advanceAmount || "",
          "Company Number ": row.gstCompanyNumber || "",
          "Guest Name   ": row.guestName || "",
        }))
      : [];

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Transaction   Report   "
    );
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, `Present Room  Transaction   Report   .xlsx`);
  };

  return (
    <div className="relative min-h-screen">
      <div className="bg-[#1E2D2B] p-4 pb-40 border-b-2">
        <div className="md:flex justify-between items-center mb-6 ">
          <div className="text-xl sm:text-2xl font-bold flex flex-col md:flex-row   mb-4 md:mb-0">
            <p className="text-white items-center ">
              {/* <HiArrowCircleLeft className   ="text-white" /> */}
              Present Room Amount
              <span className="text-red-500 ml-0 md:ml-2">
                {" "}
                Transactions Report{" "}
              </span>
            </p>
          </div>

          <div className="relative inline-block text-left   ">
            <div className="flex   justify-center ">
              {/* <a
                                href   ="#"
                                className="lg:block px-4 py-2 text-sm text-gray-700 bg-gray-100 hover:text-gray-900 mx-1   hidden "
                                role="menuitem"
                                onClick={() => handleOptionClick ('Weekly')}
                              >
                                Weekly
                              </a > */}

              {/* <a
                                href   ="#"
                                className   ="lg:block px-4 py-2 text-sm text-gray-700 bg-gray-100   hover:text-gray-900 mx-1   hidden "
                                role   ="menuitem"
                                onClick ={() => handleOptionClick ('Monthly')}
                              >
                                Monthly
                              </a > */}

              {/* <a
                                href   ="#"
                                className="lg:block px-4 py-2 text-sm text-gray-700 bg-gray-100 hover:text-gray-900 mx-1   hidden "
                                role="menuitem"
                                onClick={() => handleOptionClick('Annually')}
                              >
                                Annually
                              </a >  */}
              <div
                className="inline-flex justify-center items-center w-full rounded-md border border-gray-300 shadow-sm px-1 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                type="button"
                //onClick ={toggleDropdown   }
              >
                <FaCalendarAlt className="mr-2 h-5 w-5 text-gray-400" />
                <div
                  // className   ="origin-top-left   sm:origin-top-right absolute right-0 sm:right-0 mt-9   w-fit rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none   "
                  role="menu"
                  aria-orientation="vertical"
                  aria-labelledby="options-menu"
                >
                  <DatePicker
                    // No 'range' prop when you want single date selection
                    onChange={handleRangeChange}
                    format="YYYY-MM-DD"
                    value={selectedDate} // Changed to selectedDate
                    numberOfMonths={1}
                    className="wp"
                    placeholder="Click here and select your date"
                    calendarPosition="bottom-center"
                  />
                </div>
                {/* <FaAngleDown className   ="-mr-1 ml-2 h-5 w-5" /> */}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 px-2 h-[300px]">
          {/* <StatCard
            title="Traffic"
            value="2999"
            percentageChange={-1}
            imageSrc ={Traffic }
            altText   ="Traffic "
            colorCode   ="#31DA6C"
          />
          <StatCard
            title ="Total Users "

            value="5500"
            percentageChange={2}
            imageSrc={User}
            altText   ="User   "
            colorCode   ="#FF7530"
          />
          <StatCard
            title ="Total Sales"

            value="$15,000"
            percentageChange={-0.5}
            imageSrc={Sale}
            altText   ="Sale   "
            colorCode   ="#FF8A30"
          />
          <StatCard
            title="Performance"
            value="95%"
            percentageChange ={3}
            imageSrc={Performance}
            altText   ="Performance "
            colorCode   ="#BBDCD2"
          />   */}
          <StatCard
            title="CASH   "
            value={fetchAdditionalRecieptSummaryData?.Cash || 0}
            percentageChange={-1}
            imageSrc={cash}
            altText="Traffic "
            colorCode="#31DA6C"
          />
          <StatCard
            title="UPI "
            value={fetchAdditionalRecieptSummaryData?.UPI || 0}
            percentageChange={2}
            imageSrc={upi}
            altText="User   "
            colorCode="#FF7530"
          />
          <StatCard
            title="CARD   "
            value={fetchAdditionalRecieptSummaryData?.Card || 0}
            percentageChange={-0.5}
            imageSrc={card}
            altText="Sale   "
            colorCode="#FF8A30"
          />
          <StatCard
            title="BANK   "
            value={fetchAdditionalRecieptSummaryData?.Bank || 0}
            percentageChange={3}
            imageSrc={bank}
            altText="Performance "
            colorCode="#BBDCD2"
          />
          <StatCard
            title="CREDIT "
            value={fetchAdditionalRecieptSummaryData?.Credit || 0}
            percentageChange={3}
            imageSrc={credit}
            altText="Performance "
            colorCode="#BBDCD2"
          />
        </div>
      </div>

      <div className="relative z-10 -mt-24 mx-4 md:mx-auto md:w-[90%] lg:w-[74%] bg-white rounded-lg shadow-lg p-4">
        <div className="sm:flex   justify-between   ">
          <p className="text-lg sm:text-xl lg:text-xl pb-3 font-bold sm:flex   gap-2 lg:ml-4 mt-2">
            Present Room Amount{" "}
            <span className="text-red-500">Transactions Report </span>
          </p>
          <button
            onClick={exportToExcel}
            className="border-2 rounded-lg text-sm   font-semibold   px-4 mb-1   bg-green-600 "
          >
            Download Form
          </button>
        </div>
        <div className="w-full overflow-x-auto">
          <div className="min-w-[1800px] lg:min-w-[2700px] ">
            {/* <div className   ="bg-[#1E2D2B] text-white rounded-t-md flex items-center shadow-md border-b border-r border-l">
              <div className   ="text-center   text-sm   px-12   border-r ">Present Rooms Amount Transactions Report   </div >
              <div className   ="flex-1 text-center text-sm px-1   border-r sm:block"></div >
              <div className   ="flex-1 text-center text-sm p-3 border-r md:block"></div >
              <div className   ="flex-1 text-center text-sm p-6 border-r sm:block"></div >
              <div className   ="flex-1 text-center text-sm p-3 border-r md:block"></div >
              <div className   ="flex-1 text-center text-sm p-6 border-r sm:block"></div >
              <div className   ="flex-1 text-center text-sm p-3 border-r">Excel </div >
              <div className   ="flex-1 text-center text-sm p-3 border-r ">Close </div >
              <div className   ="flex-1 text-center text-sm p-6 border-r sm:block"></div >
              <div className   ="flex-1 text-center text-sm p-6 border-r sm:block"></div >
              <div className   ="flex-1 text-center text-sm p-6 sm:block"></div >
            </div > */}

            <div className="bg-white border-2 border-gray-300 rounded-b-xl shadow-md h-[430px] overflow-y-auto mt-4">
              <div className="flex   items-center justify-between px-2 py-3 border-b bg-gray-50 text-gray-700 font-semibold text-sm">
                <div className="w-[190px] text-center">Company </div>
                <div className="w-[190px] text-center">Room No </div>
                <div className="w-[190px] text-center">Advance </div>
                <div className="w-[190px] text-center">GST Company Number </div>
                <div className="w-[190px] text-center   ">Restaurant Amt </div>
                <div className="w-[190px] text-center   ">
                  Additional Services Amt{" "}
                </div>
                <div className="w-[190px] text-center   ">Total Amount </div>
                <div className="w-[190px] text-center   ">Cash </div>
                <div className="w-[190px] text-center   ">UPI </div>
                <div className="w-[190px] text-center   ">Card </div>
                <div className="w-[190px] text-center   ">Bank </div>
                <div className="w-[190px] text-center   ">Balance </div>
                <div className="w-[190px] text-center   ">Credit </div>
                <div className="w-[190px] text-center   ">Refund </div>
                <div className="w-[190px] text-center   ">Guest Name </div>
                <div className="w-[190px] text-center   ">Booking History </div>
              </div>

              {Array.isArray(presentroomrecieptData) &&
              presentroomrecieptData.length > 0 ? (
                presentroomrecieptData.map((row, i) => (
                  <div
                    className="flex items-center justify-between px-2 py-3 border-b bg-gray-50 text-sm   "
                    key={i}
                  >
                    <div className="w-[190px] text-center   ">
                      {row.companyName}{" "}
                    </div>
                    <div className="w-[190px] text-center   ">
                      {row.roomNumber}{" "}
                    </div>
                    <div className="w-[190px] text-center   ">
                      {row.advanceAmount}{" "}
                    </div>
                    <div className="w-[190px] text-center   ">
                      {row.gstCompanyNumber}{" "}
                    </div>
                    <div className="w-[190px] text-center   ">
                      {row.restaurantAmount}{" "}
                    </div>
                    <div className="w-[190px] text-center   ">
                      {row.additionalServicesAmount}{" "}
                    </div>
                    <div className="w-[190px] text-center   ">
                      {row.totalAmount}{" "}
                    </div>
                    <div className="w-[190px] text-center   ">{row.cash} </div>
                    <div className="w-[190px] text-center   ">
                      {row.paymentMode}{" "}
                    </div>
                    <div className="w-[190px] text-center   ">{row.card} </div>
                    <div className="w-[190px] text-center   ">{row.bank} </div>
                    <div className="w-[190px] text-center   ">
                      {row.balanceAmount}{" "}
                    </div>
                    <div className="w-[190px] text-center   ">
                      {row.credit}{" "}
                    </div>
                    <div className="w-[190px] text-center   ">
                      {row.refund}{" "}
                    </div>
                    <div className="w-[190px] text-center   ">
                      {row.guestName}{" "}
                    </div>
                    <div className="w-[190px] text-center   ">
                      {row.bookingHistory}{" "}
                    </div>
                    {/* <div className   ="w-1/6 text-center   ">Booking History </div >   */}
                    {/* <div className   ="w-1/12 text-center   ">{row .checkOutDateTime .split ("T")[0] }<br />{row .checkOutDateTime .split ("T")[1] } </div >
                <div className   ="w-1/12 text-center   ">{row .roomNumber   } </div >
                <div className   ="w-1/12 text-center   ">{row .companyName   } </div >
                <div className   ="w-1/12 text-center   ">{row .receiptType   } </div >
                <div className   ="w-1/6 text-center   ">{row .cash   } </div >
                <div className   ="w-1/6 text-center   ">{row .paymentMode   } </div >
                <div className   ="w-1/6 text-center   ">{row .cash   } </div >
                <div className   ="w-1/6 text-center   ">{row .bank   } </div >
                <div className   ="w-1/6 text-center   ">{row .balanceAmount } </div >
                <div className   ="w-1/6 text-center   ">{row .credit } </div >
                <div className   ="w-1/6 text-center   ">{row .refundVoucher   } </div >
                <div className   ="w-1/6 text-center   ">{row .loggedUserName   } </div >
                <div className   ="w-1/6 text-center   ">{ } </div >
                <div className   ="w-1/6 text-center   ">{row .guestName   } </div >
                <div className   ="w-1/6 text-center   ">{row .bookingHistory } </div >   */}
                  </div>
                ))
              ) : (
                <p className="py-4 pl-[30px] sm:pl-[100px] lg:pl-[320px] mt-[120px] ">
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
