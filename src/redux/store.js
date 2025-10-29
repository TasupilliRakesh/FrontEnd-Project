import { combineReducers, configureStore } from "@reduxjs/toolkit";
import dashboardReducer from "../redux/reducers/dashboardSlice";
//import roomReducer from "./reducers/roomListSlice";
import roomsTypeReducer from "./reducers/RoomFacilitiesReducers/roomsTypeSlice";
import plansTypeReducer from "./reducers/RoomFacilitiesReducers/plansTypeSlice";
import roomsNumberReducer from "./reducers/RoomFacilitiesReducers/roomsNumberSlice";
import bookingTypeReducer from "./reducers/RoomFacilitiesReducers/bookingTypeSlice";
import servicesReducer from "./reducers/RoomFacilitiesReducers/servicesSlice";
import bookingIdReducer from "./reducers/RoomFacilitiesReducers/bookingIdSlice";
import postLoginData from "./reducers/signinreducer";
import idProofReducer from "./reducers/RoomFacilitiesReducers/idProofSlice";
import photoReducer from "./reducers/RoomFacilitiesReducers/photoSlice";
import departmentReducer from "./reducers/RoomFacilitiesReducers/departmentSlice";
//Rakesh Code start
import blinkingtimeTypeReducer from "./reducers/RoomFacilitiesReducers/blinkingtimeTypeSlice";
import visitingpurposeTypeReducer from "./reducers/RoomFacilitiesReducers/visitingpurposeTypeSlice";
import timesettingsTypeReducer from "./reducers/RoomFacilitiesReducers/timesettingsTypeSlice";
import invoiceTypeReducer from "./reducers/RoomFacilitiesReducers/invoiceTypeSlice";
import fixtariffTypeReducer from "./reducers/fixtariffTypeSlice";
import additionalTypeReducer from "./reducers/additionalTypeSlice";
import paymentStatus from "../redux/reducers/RoomFacilitiesReducers/paymentStatus";
import paymentMode from "../redux/reducers/RoomFacilitiesReducers/paymentMode";
import personsReducer from "../redux/reducers/RoomFacilitiesReducers/personsReducer";
import roomReducer from "./reducers/RoomFacilitiesReducers/roomStatusReducer";
import taxReducers from "./reducers/RoomFacilitiesReducers/taxsReducers";
import getUserReducer from "../redux/reducers/getUserReducer";
import addUserReducer from "../redux/reducers/addUserReducer";
import deleteUserReducer from "../redux/reducers/deleteUserReducer";
import referenceReducer from "../redux/reducers/RoomFacilitiesReducers/referenceSlice";
import nameReducer from "../redux/reducers/RoomFacilitiesReducers/nameSlice";
import phoneNumberReducer from "./reducers/RoomFacilitiesReducers/phoneNumberSlice";
import cityReducer from "./reducers/RoomFacilitiesReducers/citySlice";
import stateReducer from "./reducers/RoomFacilitiesReducers/stateSlice";
import citizenshipReducer from "./reducers/RoomFacilitiesReducers/citizenshipSlice";
import advanceTypeReducer from "./reducers/advanceTypeSlice";
import reservationReducer from "./reducers/reservationReducers";
import newcompanyTypeReducer from "./reducers/newcompanyTypeSlice";
import newcompanygetTypeReducer from "./reducers/newcompanygetTypeSlice";
import fetchTariffDetailsReducer from "./reducers/getTariffByCompany";
import checkinTypeReducer from "./reducers/checkinTypeSlice";
import getEveryUserReducer from "./reducers/getEveryUser";
import companyTypeReducer from "./reducers/RoomFacilitiesReducers/companyTypeSlice";
import allRoomStatusAndSliceReducer from "./reducers/allRoomStatusSlice";
import bookingIdTypeReducer from "./reducers/bookingIdTypeSlice";
import walkinInvoiceGeneratorReducer from "./reducers/walkinInvoiceGeneratorSlice";
import timelineReducer from "./reducers/TimelineSlice";
import noShow from "./reducers/noShow";
import completeTimelineDataReducer from "./reducers/completeTimelineDataSlice";
import checkOut from "./reducers/checkOut";
import getCheckInDetailsReducer from "./reducers/getCheckinDetails";
import receiptnumberTypeReducer from "./reducers/RoomFacilitiesReducers/receiptnumberTypeSlice";
import logouttimeTypeReducer from "./reducers/RoomFacilitiesReducers/logouttimeTypeSlice";
import refundvoucherTypeReducer from "./reducers/RoomFacilitiesReducers/refundvoucherTypeSlice";
import checkOutCompleteDataReducer from "./reducers/checkOutDataFetcher";
import trashReservationReducer from "./reducers/trashReservationSlice";
import latestnewcompanyTypeReducer from "./reducers/latestnewcompanyTypeSlice";
import checkindateTypeReducer from "./reducers/checkindateTypeSlice";
import extendcheckindateTypeReducer from "./reducers/extendcheckindateTypeSlice";
import getallavailabilityroomsgetTypeReducer from "./reducers/getallavailabilityroomsTypeSlice";
import roomshiftTypeReducer from "./reducers/roomshiftTypeSlice";
import getallroomsTypeReducer from "./reducers/getallroomTypeSlice";
import updateroommaintenanceTypeReducer from "./reducers/updateroommaintenanceTypeSlice";
import getroomissuebyroomnumberTypeReducer from "./reducers/getroomissuebyroomnumberTypeSlice";
import customervisithistoryTypeReducer from "./reducers/customervisithistory";
import roomAvailabilityReducer from "./reducers/roomAvailabilityReducer";
import getallroommaintenanceTypeReducer from "./reducers/getallroommaintenanceTypeSlice";
import rollbackFromCheckInReducer from "./reducers/rollBackFromCheckIn";
import rollbackFromCheckOutReducer from "./reducers/rollBackFromCheckOut";
import presentSummary from "./reducers/reciepts/presentroomrecieptsummary";
import transcationSummary from "./reducers/reciepts/transcationSummary";
import advanceSummary from "./reducers/reciepts/advanceSummary";
import additionalSummary from "./reducers/reciepts/additionalSummary";
import fetchAdditionalServiceReport from "./reducers/reciepts/additionalReceipts";
import advanceReciepts from "./reducers/reciepts/advanceReciepts";
import transcationReciepts from "./reducers/reciepts/transcationReport";
import presentRoomReceiptReport from "./reducers/reciepts/presentroomrecieptreport";
import checkinupdatebybookingidTypeReducer from "./reducers/checkinupdatebybookingidTypeSlice";
import latestBookingDetailsReducer from "./reducers/latestBookingDetailsSlice";
import updateUser from "./reducers/updateUserReducer";
import reservationcancelTypeReducer from "./reducers/reservationcancelTypeSlice";
import sidebarTypeReducer from "./reducers/sidebarTypeSlice";
import additionalbookingidTypeReducer from "./reducers/additionalbookingidTypeSlice";
import reservationByIdReducer from "./reducers/getReservationByReservationId";
import UserHistory from "./reducers/userHistory";
import reservationReceipts from "./reducers/reciepts/reservationReducer";
import advanceByBookingIdReducer from "./reducers/advanceBybookingidTypeSlice";
import updateTariffCheckoutReducer from "./reducers/updateTariffCheckoutSlice";
import assignRoleReducer from "./reducers/assignRoleSlice";
import restaurantadditionalTypeReducer from "./reducers/restrauntadditionalTypeSlice";
import hotelnameTypeReducer from "./reducers/RoomFacilitiesReducers/hotelnameTypeSlice";
import registrationTypeReducer from "./reducers/registrationTypeSlice";
import verificationTypeReducer from "./reducers/verificationTypeSlice";
import aadharTypeReducer from "./reducers/aadharTypeSlice";
import panTypeReducer from "./reducers/panTypeSlice";
import gstnumberTypeReducer from "./reducers/gstnumberTypeSlice";
import beforeUser from "./reducers/beforeUser";
import forgotemailTypeReducer from "./reducers/forgotemailTypeSlice";
import verificationCodeTypeReducer from "./reducers/verificationcodeTypeSlice";
import resetpasswordTypeReducer from "./reducers/resetpasswordTypeSlice";
import razorpayTypeReducer from "./reducers/razorpaygetTypeSlice";
import hoteliconTypeReducer from "./reducers/hoteliconTypeSlice";
import restoreFromTrashReducer from "./reducers/TrashBin/restoreFromTrashSlice";
import getTrashDetails from "./reducers/TrashBin/getTrashSlice";
import deleteTrashItemReducer from "./reducers/TrashBin/deleteTrashItemSlice";

const rootReducer = combineReducers({
  dashboardReducer,
  roomsTypeReducer,
  plansTypeReducer,
  roomsNumberReducer,
  bookingTypeReducer,
  servicesReducer,
  bookingIdReducer,
  postLoginData,
  idProofReducer,
  photoReducer,
  departmentReducer,
  blinkingtimeTypeReducer,
  visitingpurposeTypeReducer,
  timesettingsTypeReducer,
  invoiceTypeReducer,
  fixtariffTypeReducer,
  roomReducer,
  paymentStatus,
  paymentMode,
  personsReducer,
  taxReducers,
  getUserReducer,
  addUserReducer,
  deleteUserReducer,
  referenceReducer,
  nameReducer,
  phoneNumberReducer,
  additionalTypeReducer,
  cityReducer,
  stateReducer,
  citizenshipReducer,
  advanceTypeReducer,
  reservationReducer,
  newcompanyTypeReducer,
  newcompanygetTypeReducer,
  fetchTariffDetailsReducer,
  checkinTypeReducer,
  companyTypeReducer,
  getEveryUserReducer,
  allRoomStatusAndSliceReducer,
  bookingIdTypeReducer,
  walkinInvoiceGeneratorReducer,
  timelineReducer,
  noShow,
  completeTimelineDataReducer,
  checkOut,
  getCheckInDetailsReducer,
  receiptnumberTypeReducer,
  logouttimeTypeReducer,
  refundvoucherTypeReducer,
  checkOutCompleteDataReducer,
  trashReservationReducer,
  latestnewcompanyTypeReducer,
  checkindateTypeReducer,
  extendcheckindateTypeReducer,
  getallavailabilityroomsgetTypeReducer,
  roomshiftTypeReducer,
  getallroomsTypeReducer,
  updateroommaintenanceTypeReducer,
  getroomissuebyroomnumberTypeReducer,
  customervisithistoryTypeReducer,
  roomAvailabilityReducer,
  getallroommaintenanceTypeReducer,
  rollbackFromCheckInReducer,
  rollbackFromCheckOutReducer,
  presentSummary,
  transcationSummary,
  advanceSummary,
  additionalSummary,
  fetchAdditionalServiceReport,
  advanceReciepts,
  transcationReciepts,
  presentRoomReceiptReport,
  checkinupdatebybookingidTypeReducer,
  latestBookingDetailsReducer,
  updateUser,
  reservationcancelTypeReducer,
  sidebarTypeReducer,
  additionalbookingidTypeReducer,
  reservationByIdReducer,
  UserHistory,
  reservationReceipts,
  advanceByBookingIdReducer,
  updateTariffCheckoutReducer,
  assignRoleReducer,
  restaurantadditionalTypeReducer,
  hotelnameTypeReducer,
  registrationTypeReducer,
  verificationTypeReducer,
  aadharTypeReducer,
  panTypeReducer,
  gstnumberTypeReducer,
  beforeUser,
  forgotemailTypeReducer,
  verificationCodeTypeReducer,
  resetpasswordTypeReducer,
  razorpayTypeReducer,
  hoteliconTypeReducer,
  restoreFromTrashReducer,
  getTrashDetails,
  deleteTrashItemReducer,
});

export const store = configureStore({
  reducer: { rootReducer },
});
