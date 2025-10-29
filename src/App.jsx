import "./App.css";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { Provider, useDispatch, useSelector } from "react-redux";
import { store } from "./redux/store";
import Signin from "./components/signin/Signin";
import Dashboard from "./components/dashboard/Dashboard";
// import Adduser from "./components/adduser/Adduser";
import Sidebar from "./components/sidebar/Sidebar";
import RoomFacilities from "./components/roomfacilities/RoomFacilities";
// import AdvancePage from "./components/advancepage/AdvancePage"
import RoomFinal from "./components/roomfacilities/RoomFinal";
// Pawan Code starts
import DashboardCalender from "./components/DashboardCalender";
// import FixTarrifList from "./components/fixtarriflist/FixTarrifList";
import FixList from "./components/fixtarriflist/FixList";
import Advance from "./components/advancepage/Advance";
import AddUser1 from "./components/adduser/AddUser1";
import Checkin1 from "./components/checkin/Checkin1";
// import Reservationpage from "./components/reservationpage/Reservationpage";
import Addroom1 from "./components/addroom/AddRoom1";
import Fixtariff1 from "./components/fixtariff/Fixtariff1";
import Userlist1 from "./components/userlist/Userlist1";
import Reservation from "./components/CalenderRooms";
import ReservationUpdate from "./components/CalenderRooms/ReservationUpdate";
import AdditionalService1 from "./components/additionalservicepage/AdditionalService1";
import NewCompany1 from "./components/newcompany/NewCompany1";
import AddRoomList1 from "./components/addroom/AddRoomList1";
import ReservationList1 from "./components/reservationpage/ReservationList1";
import Checkinupdate1 from "./components/checkinupdate/Checkinupdate1";
import Checkinupdate2 from "./components/checkinupdate2/Checkinupdate2";
import checkOut1 from "./components/checkOut/checkOut1";
import CheckOut1 from "./components/checkOut/checkOut1";
import Latestnewcompany1 from "./components/company/Latestnewcompany1";
import RoomShift1 from "./components/roomshift/RoomShift1";
import UpdateRoom1 from "./components/updateroommaintainancedetails/UpdateRoom1";
import Customerhistory1 from "./components/customervisithistorypage/Customerhistory1";
import RoomAvailability1 from "./components/roomAvailability/roomAvailability1";
import Additionalreciepts from "./components/Reports/additionalReceipts/additionalReciepts1";
import AdvanceReciepts1 from "./components/Reports/advanceReceipts/advanceReciepts1";
import TranscationReport1 from "./components/Reports/transcationReport/transcationReport1";
import Presentroomsamounttranscationreport from "./components/Reports/presentroomsamounttranscationreport/presenttroomsamounttranscationreport1";
import AssignRole1 from "./components/assignRole/assignRole1";
import UpdateUser1 from "./components/userlistupdate/updateUser1";
import { useEffect, useReducer, useRef, useState } from "react";
import UserHistory1 from "./components/userHistory/userHistory1";
import ReservationReport1 from "./components/Reports/reservationReport/reservationReport1";
import { fetchLogoutTimeType } from "./redux/reducers/RoomFacilitiesReducers/logouttimeTypeSlice";
import statusCodes from "./utils/statusCodes";
import RestaurantAdditional1 from "./components/restaurantadditional/RestaurantAdditional1";
import RoleList1 from "./components/RoleList/RoleList1";
import UpdateAssignRole1 from "./components/assignRole/UpdateAssignRole1";
import RegistrationPage from "./components/registrationpage/RegistrationPage";
import Verification from "./components/verification/Verification";
import Forgotpassword from "./components/forgotpassword/Forgotpassword";
import Verificationcode from "./components/forgotpassword/verificationcode";
import Resetpassword from "./components/forgotpassword/Resetpassword";
import Razorpay from "./components/razorpay/Razorpay";
import TrashBin1 from "./components/TrashBin/TrashBin1";
import Receipt from "./components/DocumentPrinter";
import NotFound from "./components/NotFound";
//Pawan Code ends

function AuthWatcher() {
  const navigate = useNavigate();
  const hasShownAlertRef = useRef(false);
  useEffect(() => {
    const publicRoutes = ["/login", "/", "/api/verify", "/forgotpassword"];
    if (publicRoutes.includes(window.location.pathname)) {
      return; // Skip auth check for public pages
    }
    const userDetails = JSON.parse(localStorage.getItem("loginData"));
    let timer;
    let messageTimer;
    if (!userDetails) {
      navigate("/login");
    } else {
      const { expiredTime } = userDetails;
      const expiryDateObject = new Date(expiredTime.replace(" ", "T"));
      const nowDate = new Date();
      const expiredInSeconds = expiryDateObject - nowDate;
      if (expiredInSeconds < 0) {
        navigate("/login");
        localStorage.removeItem("loginData");
      } else {
        // navigate("/dashboardCalender");
        timer = setTimeout(() => {
          localStorage.removeItem("loginData");
          navigate("/login");
        }, expiredInSeconds);
        const fiveMinutesBeforeExpiry = expiredInSeconds - 5 * 60 * 1000;
        if (fiveMinutesBeforeExpiry > 0) {
          messageTimer = setTimeout(() => {
            if (!hasShownAlertRef.current) {
              alert(
                "⚠️ Your session will expire in 5 minutes. Please save your work or re-authenticate."
              );
              hasShownAlertRef.current = true;
            }
          }, fiveMinutesBeforeExpiry);
        } else {
          if (!hasShownAlertRef.current) {
            alert("⚠️ Your session will expire soon!");
            hasShownAlertRef.current = true;
          }
        }
      }
    }
    return () => {
      timer && clearTimeout(timer);
      messageTimer && clearTimeout(messageTimer);
    };
  }, [navigate]);
  return null;
}

function logOut(navigate) {
  localStorage.removeItem("loginData");
  navigate("/login");
}

function InactivityHandler({ setIsLoggedIn }) {
  const timer = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { fetchLogouttimeTypeData, logouttimeTypeDataFetchStatus } =
    useSelector((state) => state.rootReducer.logouttimeTypeReducer.fetchData);
  const timeValue = parseInt(fetchLogouttimeTypeData?.[0]?.logoutTime ?? "20");
  const time = useRef(timeValue);
  function timeoutHandler(navigate) {
    logOut(navigate);
    setIsLoggedIn(false);
  }
  const resetTimer = () => {
    if (timer.current) {
      clearTimeout(timer.current);
    }
    timer.current = setTimeout(() => {
      timeoutHandler(navigate, setIsLoggedIn);
    }, (time.current ?? 20) * 60 * 1000);
  };

  useEffect(() => {
    const events = [
      "mousemove",
      "keydown",
      "mousedown",
      "scroll",
      "touchstart",
    ];
    events.forEach((e) => {
      window.addEventListener(e, resetTimer);
    });
    dispatch(fetchLogoutTimeType());
    return () => {
      events.forEach((e) => window.removeEventListener(e, resetTimer));
      if (timer.current) {
        clearTimeout(timer.current);
      }
    };
  }, []);

  useEffect(() => {
    if (logouttimeTypeDataFetchStatus === statusCodes.SUCCESS) {
      const timeValue = fetchLogouttimeTypeData?.data?.[0]?.logoutTime;
      time.current = timeValue;
    }
  }, [logouttimeTypeDataFetchStatus]);
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("loginData")
  );

  return (
    <>
      <Provider store={store}>
        <BrowserRouter>
          <AuthWatcher />
          {isLoggedIn && <InactivityHandler setIsLoggedIn={setIsLoggedIn} />}
          <Routes>
            <Route
              path="/login"
              element={<Signin setIsLoggedIn={setIsLoggedIn} />}
            />
            <Route path="/api/verify" element={<Verification />} />
            <Route path="/" element={<RegistrationPage />} />
            {/* <Route path="/login" element={<Signin />} /> */}
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="adduser" element={<AddUser1 />} />
            <Route path="sidebar" element={<Sidebar />} />
            <Route path="roomfacilities" element={<RoomFacilities />} />
            <Route path="advancepage" element={<Advance />} />
            <Route path="list" element={<FixList />} />
            <Route path="rooms" element={<RoomFinal />} />
            {/* Pawan code starts */}
            <Route path="/dashboardCalender" element={<DashboardCalender />} />
            <Route path="checkin" element={<Checkin1 />} />
            {/* <Route path="reservationpage" element={<Reservation />} /> */}
            <Route path="addroom" element={<Addroom1 />} />
            <Route path="fixtarrif" element={<Fixtariff1 />} />
            <Route path="userlist" element={<Userlist1 />} />
            <Route path="/reservation" element={<Reservation />} />
            <Route path="/reservationupdate" element={<ReservationUpdate />} />
            <Route path="additionalservice" element={<AdditionalService1 />} />
            <Route path="newcompany" element={<NewCompany1 />} />
            <Route path="roomlist" element={<AddRoomList1 />} />
            <Route path="reservationlist" element={<ReservationList1 />} />
            {/* Pawan code ends */}
            <Route path="checkinupdate2" element={<Checkinupdate1 />} />
            <Route path="checkinupdate1" element={<Checkinupdate2 />} />
            <Route path="/checkout" element={<CheckOut1 />} />
            <Route path="/latestnewcompany" element={<Latestnewcompany1 />} />
            <Route path="roomshift" element={<RoomShift1 />} />
            <Route path="updateroom" element={<UpdateRoom1 />} />
            <Route path="customervisithistory" element={<Customerhistory1 />} />
            <Route path="/roomAvailability" element={<RoomAvailability1 />} />
            <Route path="additionalReceipts" element={<Additionalreciepts />} />
            <Route path="advanceReceipts" element={<AdvanceReciepts1 />} />
            <Route path="TranscationReport" element={<TranscationReport1 />} />
            <Route
              path="Presentroomsamounttranscationreport"
              element={<Presentroomsamounttranscationreport />}
            />
            <Route path="reservationreport" element={<ReservationReport1 />} />
            <Route path="AssignRole" element={<AssignRole1 />} />
            <Route path="updateUser" element={<UpdateUser1 />} />
            <Route path="userHistory" element={<UserHistory1 />} />
            <Route
              path="restaurantAdditional"
              element={<RestaurantAdditional1 />}
            />
            <Route path="/roleList" element={<RoleList1 />} />
            <Route path="/updateAssignRole" element={<UpdateAssignRole1 />} />
            <Route path="/forgotpassword" element={<Forgotpassword />} />
            <Route path="/verifypassword" element={<Verificationcode />} />
            <Route path="/resetpassword" element={<Resetpassword />} />
            <Route path="/payment" element={<Razorpay />} />
            <Route path="/trash-bin" element={<TrashBin1 />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </Provider>
    </>
  );
}

export default App;
