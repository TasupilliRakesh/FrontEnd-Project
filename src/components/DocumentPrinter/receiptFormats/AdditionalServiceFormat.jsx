const AdditionalServiceFormat = ({ companyDetails, data }) => {
  function formatDate(dateStr) {
    const date = new Date(dateStr);
    const options = { day: "2-digit", month: "long", year: "numeric" };
    return date.toLocaleDateString("en-GB", options);
  }

  const ADVANCE_PAID_NAMES = {
    RA: "Reservation Payment",
    INA: "Checkin Payment",
    ADDL: "Additional Service Payment",
    OutP: "Check out Payment",
    RS: "Restaurant Service Payment",
  };

  return (
    <>
      <div className="flex justify-between items-center my-10">
        <div className="">
          <h1 className="page-upper-case font-semibold mb-2">Invoiced From</h1>
          <p className="font-bold">{companyDetails.companyName}</p>
          <p className="font-bold">
            Mobile:{" "}
            <span className="font-normal">{companyDetails.mobileNo}</span>
          </p>
          <p className="font-bold">
            Email: <span className="font-normal">{companyDetails.email}</span>
          </p>
        </div>
        <div className="text-end">
          <h1 className="page-upper-case font-semibold mb-2">Invoiced To</h1>

          <p className="font-bold">Details of the Guest</p>
          <p className="font-bold">
            Guests Name: <span className="font-normal">{data.guestName}</span>
          </p>
        </div>
      </div>
      <table className="border-collapse border border-black w-full my-4 mb-14">
        <thead className="[&_th]:border [&_th]:border-black [&_th]:p-1 text-sm">
          <tr>
            <th rowSpan={2} className="w-[80px]">
              Room No.
            </th>
            <th colSpan={8}>Additional Service Receipt</th>
          </tr>
          <tr>
            <th>Service Type</th>
            <th>Charges</th>
            <th>Present Paid</th>
            <th>Remaining Balance</th>
          </tr>
        </thead>
        <tbody className=" [&_td]:border [&_td]:border-black [&_td]:p-1 [&_td]:text-center text-xs">
          <tr>
            <td>{data?.reservationRoomNos}</td>
            <td>{data?.serviceType}</td>

            <td>{data?.charges}</td>
            <td>{data?.presentPaid}</td>
            <td>{data?.balance}</td>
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
              <td>{data.paymentModes}</td>
              <td>{data.presentPaid} /-</td>
            </tr>
          </tbody>
        </table>
        <table className="text-sm">
          <tbody className="text-end [&_td]:px-2">
            <tr>
              <td>Total Charges</td>
              <td>{data?.charges}₹</td>
            </tr>
            <tr>
              <td>Advance Paid</td>
              <td>{data?.presentPaid}₹</td>
            </tr>
            <tr className="font-bold border-t-2 border-black">
              <td>Remaining Balance</td>
              <td>{data?.charges - data?.presentPaid}₹</td>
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

export default AdditionalServiceFormat;
