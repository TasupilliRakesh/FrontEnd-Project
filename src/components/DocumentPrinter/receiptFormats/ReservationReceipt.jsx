import React from "react";

const ReservationReceipt = ({ companyDetails, data }) => {
  //   const data = {
  //     guestDetails: {
  //       guestName: "Mehedi Hassan",
  //       mobileNo: "9973525849",
  //       email: "hhei@gamil.com",
  //     },
  //   };

  function formatDate(dateStr) {
    const date = new Date(dateStr);
    const options = { day: "2-digit", month: "long", year: "numeric" };
    return date.toLocaleDateString("en-GB", options);
  }

  return (
    <>
      {/* Header */}
      {/* Invoice details */}
      <div className="flex justify-between items-center my-10">
        <div>
          <h1 className="page-upper-case font-semibold mb-2">Invoiced From</h1>
          <p className="font-bold">{companyDetails.companyName}</p>
          <p className="font-bold">
            Mobile:{" "}
            <span className="font-normal">{companyDetails.mobileNo}</span>
          </p>
          <p className="font-bold">
            Email: <span className="font-normal">{companyDetails.email}</span>
          </p>
          {/* <p className="font-bold">
              Website:{" "}
              <span className="font-normal">
                {data.companyDetails.websiteLink}
              </span>
            </p> */}
        </div>
        <div className="text-end">
          <h1 className="page-upper-case font-semibold mb-2">Invoiced To</h1>

          <p className="font-bold">Details of the Guest</p>
          <p className="font-bold">
            Guests Name: <span className="font-normal">{data.guestName}</span>
          </p>
          {data.phoneNumber && (
            <p className="font-bold">
              Mobile: <span className="font-normal">{data.phoneNumber}</span>
            </p>
          )}
          {/* <p className="font-bold">
            Email:{" "}
            <span className="font-normal">{data.email}</span>
          </p> */}
        </div>
      </div>
      <table className="border-collapse border border-black w-full my-4 mb-14">
        <thead className="[&_th]:border [&_th]:border-black [&_th]:p-1 text-sm">
          <tr>
            <th rowSpan={2} className="w-[80px]">
              No. of people
            </th>
            <th rowSpan={2} className="w-[130px]">
              Date
            </th>
            <th colSpan={8}>Room Rent Details</th>
          </tr>
          <tr>
            <th>No of Days</th>
            {/* <th>Rent Per Day</th> */}
            <th>Tot. Rent</th>
            <th>Tax</th>
            <th>Tot. Amt</th>
            <th>Amount Paid</th>
          </tr>
        </thead>
        <tbody className=" [&_td]:border [&_td]:border-black [&_td]:p-1 [&_td]:text-center text-xs">
          <tr>
            <td>
              Adults: {data?.noOfPersons}
              <br />
              Childs: {data?.noOfChilds}
            </td>
            <td>
              {formatDate(data?.checkInDate)} {data?.checkInTime} to <br />{" "}
              {formatDate(data?.checkOutDate)} {data?.checkOutTime}
            </td>
            <td>{data?.noOfNights}</td>
            <td>{data?.roomCharges}</td>
            {/* <td>{data.noOfNights * data.roomCharges}</td> */}
            <td>{data.tax}</td>
            <td>{data.grossAmount}</td>
            <td>{data.advance}</td>
          </tr>
        </tbody>
      </table>
      <div className="flex justify-between items-start">
        <table className="border text-sm">
          <thead className="[&_th]:px-2 [&_th]:text-center [&_th]:border [&_th]:border-black">
            <tr>
              <th>Payment Mode</th>
              <th>Amount Paid</th>
            </tr>
          </thead>
          <tbody className="[&_td]:text-center  [&_td]:border [&_td]:border-black">
            <tr>
              <td>{data.paymentMode}</td>
              <td>{data.advance} /-</td>
            </tr>
          </tbody>
        </table>
        <table className="text-sm">
          <tbody className="text-end [&_td]:px-2">
            <tr>
              <td>Total Charges</td>
              <td>{data?.grossAmount}₹</td>
            </tr>
            <tr>
              <td>Advance Paid</td>
              <td>{data?.advance}₹</td>
            </tr>
            <tr className="font-bold border-t-2 border-black">
              <td>Remaining Balance</td>
              <td>{data?.balanceAmount}₹</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="">
        <h1 className="text-uppercase font-bold mt-4">Terms & Conditions</h1>
        <ol className="text-sm list-decimal page-normal-case">
          <li>
            Terms of use: Our site may use "cookies" to enhance User experience
          </li>
          <li>
            User's web browser places cookies on their hard drive for
            record-keeping purposes and sometimes to track information about
            them.
          </li>
          <li>
            User may choose to set thie web browser to refuse cookies, or alert
            you when cookies are being sent.
          </li>
          <li>
            If they do so, note that some parts of the site may not function
            properly.
          </li>
        </ol>
      </div>
    </>
  );
};

export default ReservationReceipt;
