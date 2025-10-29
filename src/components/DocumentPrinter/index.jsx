import { useReactToPrint } from "react-to-print";
import { useEffect, useRef, useState } from "react";
import invoiceLogo from "./files/invoiceLogo.png";
import "./print.css";
import { useInvoicePrinter } from "../../utils/useInvoicePrinter";
import { getAuthData } from "../../utils/userData";
import ReservationReceipt from "./receiptFormats/ReservationReceipt";
import AdvanceReceiptFormat from "./receiptFormats/AdvanceReceiptFormat";
import AdditionalServiceFormat from "./receiptFormats/AdditionalServiceFormat";
import RestaurantAdditional from "../restaurantadditional/RestaurantAdditional";
import RestaurantServiceFormat from "./receiptFormats/RestaurantServiceFormat";
import CheckOutReceipt from "./receiptFormats/CheckOutReceipt";
import { useDispatch, useSelector } from "react-redux";
import { fetchHoteliconType } from "../../redux/reducers/hoteliconTypeSlice";

const Receipt = ({ onPrinted, content, fromPage }) => {
  const dispatch = useDispatch();
  const componentRef = useRef(null);
  const companyAuthData = getAuthData();
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const { hotelName, address, city, phoneNo, emailId } = companyAuthData;
  const imageUrl = sessionStorage.getItem("imageUrl");

  useEffect(() => {
    if (isImageLoaded) {
      handlePrint();
    } else if (imageUrl === null) {
      handlePrint();
    }
  }, [isImageLoaded]);

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: "Invoice",
    onAfterPrint: () => {
      if (onPrinted) onPrinted();
    },
  });

  const getTodayDate = () => {
    const today = new Date();
    const options = { year: "numeric", month: "long", day: "numeric" };
    const formatted = today.toLocaleDateString("en-US", options);
    return formatted;
  };

  const getCurrentTime = () => {
    const now = new Date();
    const time = now.toLocaleTimeString("en-GB"); // HH:mm:ss (24-hour)
    return time;
  };

  const companyDetails = {
    img: invoiceLogo,
    companyName: hotelName,
    address: `${address},${city}`,
    orderId: "HMG302",
    mobileNo: phoneNo,
    email: emailId,
  };
  return (
    <div className="p-2 !normal-case page-normal-case hidden">
      {/* Receipt content */}
      <div
        ref={componentRef}
        className="bg-white text-black rounded-md p-2 px-20 page-normal-case"
      >
        <div className="flex flex-col justify-center items-center gap-3 mb-6">
          {imageUrl && (
            <img
              src={imageUrl}
              alt="invoice"
              className="h-10"
              onLoad={() => setIsImageLoaded(true)}
            />
          )}
          <h1 className="text-lg font-bold">{hotelName}</h1>
          <div className="text-center">
            <p>Address: {companyDetails.address}</p>
            <p>Booking ID: {content.bookingId}</p>
            <p>Issue Date: {getTodayDate()}</p>
            <p>Issue Time: {getCurrentTime()}</p>
          </div>
        </div>
        {/* Remaining Content Start */}
        {fromPage === "reservation" && (
          <ReservationReceipt companyDetails={companyDetails} data={content} />
        )}
        {fromPage === "advance" && (
          <AdvanceReceiptFormat
            companyDetails={companyDetails}
            data={content}
          />
        )}
        {fromPage === "additionalServices" && (
          <AdditionalServiceFormat
            companyDetails={companyDetails}
            data={content}
          />
        )}
        {fromPage === "restaurantServices" && (
          <RestaurantServiceFormat
            companyDetails={companyDetails}
            data={content}
          />
        )}
        {fromPage === "checkOut" && (
          <CheckOutReceipt companyDetails={companyDetails} data={content} />
        )}
        {/* Remaining Content End */}
        <div className="flex justify-between items-end h-48">
          <div className="">
            <hr />
            <p>Guest Signature</p>
          </div>
          <div className="">
            <hr />
            <p>Authorized Signature</p>
          </div>
        </div>
      </div>

      {/* Print button (won’t show in print if hidden via CSS) */}
      <button
        onClick={handlePrint}
        className="block mx-auto mt-4 bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
      >
        Print / Save as PDF
      </button>
    </div>
  );
};

export default Receipt;
