import { useNavigate } from "react-router-dom";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCustomervisithistoryType } from "../../redux/reducers/customervisithistory";
import { useLocation } from "react-router-dom";

const Customerhistory = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const location = useLocation();
  const rawSearch = location.state?.searchTerm ?? "";

  //customer visit history start
  const { putData } = useSelector(
    (state) => state.rootReducer.customervisithistoryTypeReducer
  );
  // const {
  //   fetchCustomervisithistoryTypeData,
  //   customervisithistoryTypeDataFetchStatus,
  // } = putData;
  const {
    phoneHistoryData,
    guestNameHistoryData,
    customervisithistoryTypeDataFetchStatus,
  } = useSelector((state) => state.rootReducer.customervisithistoryTypeReducer);

  // useEffect(() => {
  //   getData1();
  // }, [dispatch]);

  // const getData1 = () => {
  //   dispatch(fetchCustomervisithistoryType());
  // };
  const buildFilters = (term) => {
    if (term && typeof term === "object") return term;

    const digits = (term || "").replace(/\D/g, "");
    const alpha = (term || "").replace(/\d/g, "").trim();

    const filters = {};
    if (digits.length >= 7) filters.phoneNumber = digits;
    if (alpha.length) filters.guestName = alpha;
    return filters;
  };

  useEffect(() => {
    const filters = buildFilters(rawSearch);
    if (Object.keys(filters).length) {
      dispatch(fetchCustomervisithistoryType(filters));
    }
  }, [dispatch, rawSearch]);

  const combinedData = [...phoneHistoryData, ...guestNameHistoryData];
  //
  return (
    <div>
      <h1 className="text-[15px] sm:text-xl lg:text-2xl font-bold text-center mb-6 text-white">
        Customer Visits <span className="text-[#F5002F]">History</span>
      </h1>
      <div className="p-4 w-full flex flex-col gap-4 items-center">
        <div className="w-full sm:w-[79%] lg:w-[77.3%] overflow-x-auto">
          <div className="min-w-[1100px]">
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
                Room Number
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Invoice Number
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Booking ID
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Company Name
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                CheckIn Date
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                CheckOut Date
              </div>
              {/* <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Booking Type
              </div> */}
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Room Type
              </div>
            </div>

            <div className="bg-white border-2 border-gray-300 center rounded-xl shadow-md mt-4 h-[430px] overflow-y-auto text-black">
              {combinedData.map((role, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between px-1 py-5 border-b last:border-b-0 hover:bg-gray-100 transition"
                >
                  <div
                    className="flex justify-evenly items-center sm:gap-1 lg:gap-4 w-[99px] shrink-0
  text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px] "
                  >
                    <input type="checkbox" />
                    <span className="lg:text-[13.7px]">{index + 1}</span>
                  </div>
                  <div
                    className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    {role.roomNumber}
                  </div>
                  <div
                    className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    {role.invoiceNumber}
                  </div>
                  <div
                    className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    {role.bookingId}
                  </div>
                  <div
                    className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    {role.companyName}
                  </div>
                  <div
                    className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    {role.checkInDate}
                  </div>
                  <div
                    className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    {role.checkOutDate}
                  </div>
                  {/* <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                            {company .remarks?.join(", ") }
              </div > */}
                  <div
                    className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    {role.roomType}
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

export default Customerhistory;
