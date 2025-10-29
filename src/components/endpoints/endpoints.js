let HOSTNAME = "";
let PROTO = "";
let BASE = "";

if (typeof window !== "undefined") {
  HOSTNAME = "hotel.nssorg.com/NSS";
  PROTO = "https";
  BASE = `${PROTO}://${HOSTNAME}`;
}

const endpoints = {
  login: `${BASE}/api/User_UserList/login`,
  getRoomsListEndpoint: `${BASE}/RoomList/getAllRoomList`,
  // RoomTypeStart
  getRoomsTypeEndpoint: `${BASE}/RoomType/roomTypeDataByHotel`,
  postRoomsTypeEndpoint: `${BASE}/RoomType/saveRoomType`,
  deleteRoomsTypeEndpoint: `${BASE}/RoomType/deleteRoomType`,
  updateRoomsTypeEndpoint: `${BASE}/RoomType/updateRoomType`,
  // RoomTypeEnd
  //PlanTypeStart
  getPlansTypeEndpoint: `${BASE}/Api/EPCP/epcpDataByHotel`,
  postPlansTypeEndpoint: `${BASE}/Api/EPCP/Add_EPCP`,
  deletePlansTypeEndpoint: `${BASE}/Api/EPCP/Delete_EPCP`,
  updatePlansTypeEndpoint: `${BASE}/Api/EPCP/Update_EPCP`,
  //PlanTypeEnd
  // RoomsNumberStart
  getRoomsNumberEndpoint: `${BASE}/api/admin/roomDataByHotel`,
  postRoomsNumberEndpoint: `${BASE}/api/admin/addRooms`,
  updateRoomsNumberEndpoint: `${BASE}/api/admin/updateRoom`,
  deleteRoomsNumberEndpoint: `${BASE}/api/admin/deleteRoom`,
  // RoomsNumberEnd
  //BookingTypeStart
  getBookingTypeEndpoint: `${BASE}/BookingType/getBookingIdByHotel`,
  postBookingTypeEndpoint: `${BASE}/BookingType/addBookingType`,
  updateBookingTypeEndpoint: `${BASE}/BookingType/updateBookingType`,
  deleteBookingTypeEndpoint: `${BASE}/BookingType/deleteBookingType`,
  //BookingTypeEnd
  // ServicesStart
  getServicesEndpoint: `${BASE}/api/admin/extraServiceDataByHotel`,
  postServicesEndpoint: `${BASE}/api/admin/AddExtraServices`,
  updateServicesEndpoint: `${BASE}/api/admin/UpdateExtraServices`,
  deleteServicesEndpoint: `${BASE}/api/admin/DeleteExtraServices`,
  // ServicesEnd
  //BookingIdStart
  getBookingIdEndpoint: `${BASE}/BookingId/getBookingIdByHotel`,
  postBookingIdEndpoint: `${BASE}/BookingId/addData`,
  updateBookingIdEndpoint: `${BASE}/BookingId/updateData`,
  deleteBookingIdEndpoint: `${BASE}/BookingId/deleteData`,
  //BookingIdEnd
  //idProofStart
  getIdProofEndpoint: `${BASE}/IdProof/IdProffDataByHotel`,
  postIdProofEndpoint: `${BASE}/IdProof/SaveIdProof`,
  updateIdProofEndpoint: `${BASE}/IdProof/updateIdProofType`,
  deleteIdProofEndpoint: `${BASE}/IdProof/deleteById`,
  //idProofEnd
  //GuestPhotoStart
  getPhotoEndpoint: `${BASE}/GuestPhoto/getAll`,
  postPhotoEndpoint: `${BASE}/GuestPhoto/uploadGuestPhoto`,
  updatePhotoEndpoint: `${BASE}/GuestPhoto/update`,
  deletePhotoEndpoint: `${BASE}/GuestPhoto/deleteById`,
  //Guest Photo End
  //Department Start
  getDepartmentEndpoint: `${BASE}/Department/getdepartmentDataByHotel`,
  postDepartmentEndpoint: `${BASE}/Department/SaveDepartment`,
  updateDepartmentEndpoint: `${BASE}/Department/updateDepartemeent`,
  deleteDepartmentEndpoint: `${BASE}/Department/deleteById`,
  //Department End
  //Rakesh Code
  //BlinkingTimeStart
  getBlinkingTimeTypeEndpoint: `${BASE}/ButtonBlinkingTime/getBlinkTime`,
  postBlinkingTimeTypeEndpoint: `${BASE}/ButtonBlinkingTime/addBlinkTime`,
  deleteBlinkingTimeTypeEndpoint: `${BASE}/ButtonBlinkingTime/deleteBlinkTime`,
  updateBlinkingTimeTypeEndpoint: `${BASE}/ButtonBlinkingTime/updateBlinkTime`,
  //BlinkingTimeEnd

  //VisitingPurpose
  getVisitingTypeEndpoint: `${BASE}/VisitingPurpose/getVisitingDataByHotel`,
  postVisitingTypeEndpoint: `${BASE}/VisitingPurpose/SaveVisit`,
  deleteVisitingTypeEndpoint: `${BASE}/VisitingPurpose/DeletbyVisitId`,
  updateVisitingTypeEndpoint: `${BASE}/VisitingPurpose/updateVisitPurpose`,
  //VisitingPurpose

  //TimeSettingsStart
  getTimeSettingsTypeEndpoint: `${BASE}/NotificationTime/getAllTimes`,
  postTimeSettingsTypeEndpoint: `${BASE}/NotificationTime/saveTime`,
  deleteTimeSettingsTypeEndpoint: `${BASE}/NotificationTime/deleteTimeById`,
  updateTimeSettingsTypeEndpoint: `${BASE}/NotificationTime/updateTimeById`,
  //TimeSettingsEnd

  //InVoiceStart
  getInvoiceTypeEndpoint: `${BASE}/Invoice/InvoiceDataByHotel`,
  postInvoiceTypeEndpoint: `${BASE}/Invoice/addInvoice`,
  deleteInvoiceTypeEndpoint: `${BASE}/Invoice/deleteInvoice`,
  updateInvoiceTypeEndpoint: `${BASE}/Invoice/updateInvoice`,
  fixtarrifpost: `${BASE}/FixTarrif/saveTarrif`,
  fixtarrifget: `${BASE}/FixTarrif/getDataByHotelId`,
  fixtarrifdelete: `${BASE}/FixTarrif/deleteTarrif`,
  fixtarrifupdate: `${BASE}/FixTarrif/updateTarrif`,
  //Rakesh End
  //Reference Start
  getReferenceEndpoint: `${BASE}/Reference/referenceDataByHotel`,
  postReferenceEndpoint: `${BASE}/Reference/saveReference`,
  updateReferenceEndpoint: `${BASE}/Reference/updateReferenceById`,
  deleteReferenceEndpoint: `${BASE}/Reference/deleteReferenceById`,
  //reference end
  //name start
  getNameEndpoint: `${BASE}/Name/getAll`,
  postNameEndpoint: `${BASE}/Name/Save`,
  updateNameEndpoint: `${BASE}/Name/updateNameById`,
  deleteNameEndpoint: `${BASE}/Name/deleteById`,
  //name end
  //phone numbers start
  getPhoneNoEndpoint: `${BASE}/Phone/getAllPhones`,
  postPhoneNoEndpoint: `${BASE}/Phone/savePhone`,
  updatePhoneNoEndpoint: `${BASE}/Phone/updatePhoneById`,
  deletePhoneNoEndpoint: `${BASE}/Phone/deletePhoneById`,
  //phone numbers end

  additionalget: `${BASE}/AdditionalService/getAdditionalServiceDataByHotelId`,
  // additionaldelete: `${BASE}/AdditionalService/delete`,
  additionaldelete: `${BASE}/AdditionalService/deleteByIdStoreInTrash`,
  additionalpost: `${BASE}/AdditionalService/save`,
  additionalupdate: `${BASE}/AdditionalService/update`,
  additionalGetByBookingId: `${BASE}/AdditionalService/getAdditionalServicesByBookingId`,

  //cities start
  getCityEndpoint: `${BASE}/City/cityDataByHotel`,
  postCityEndpoint: `${BASE}/City/SaveCity`,
  updateCityEndpoint: `${BASE}/City/updateCityName`,
  deleteCityEndpoint: `${BASE}/City/deletebyId`,
  //cities end

  //states start
  getStateEndpoint: `${BASE}/State/getStateDataByHotel`,
  postStateEndpoint: `${BASE}/State/saveStates`,
  updateStateEndpoint: `${BASE}/State/updateStateById`,
  deleteStateEndpoint: `${BASE}/State/deleteStateById`,
  //states end

  //citizenship start
  getCitizenshipEndpoint: `${BASE}/Citizen/cityzenByHotel`,
  postCitizenshipEndpoint: `${BASE}/Citizen/addCitizenship`,
  updateCitizenshipEndpoint: `${BASE}/Citizen/updateCitizenshipById`,
  deleteCitizenshipEndpoint: `${BASE}/Citizen/deleteCitizenshipById`,
  //citizenship end
  advanceget: `${BASE}/Advanced/getAdvancedPageByHotelId`,
  advanceSave: `${BASE}/Advanced/SaveAdvanced`,
  advanceUpdate: `${BASE}/Advanced/updateData`,
  // advanceDelete: `${BASE}/Advanced/deleteById`,
  advanceDelete: `${BASE}/Advanced/deleteByIdStoreInTrash`,
  advanceDetailsGetById: `${BASE}/Advanced/getByBookingId`,
  //newCompany
  newcompany: `${BASE}/Company/getDataByHotelId`,
  newcompany1: `${BASE}/options/all`,
  newcompanydelete: `${BASE}/Company/deleteCompany`,
  newcompanypost: `${BASE}/Company/addCompany`,
  newcompanyupdate: `${BASE}/Company/updateCompany`,
  //newCompany end
  getTariffByCompanyEndpoint: `${BASE}/FixTarrif/getByCompanyName`,
  //checkin start
  checkinget: `${BASE}/CheckIn/getAllCheckInDetails`,
  // checkinpost: `${BASE}/CheckIn/addCheckIn`,
  checkinpost: `${BASE}/CheckIn/multiRoomCheckIn`,
  checkindelete: `${BASE}/CheckIn/deleteCheckInDetailsByBookinIdIntoTrash`,
  checkinupdate: `${BASE}/CheckIn/updateCheckIn`,
  //checkin end
  getEveryUserEndpoint: `${BASE}/api/getAllUsers`,
  //company name start
  companypost: `${BASE}/companyName/addCompanyName`,
  companyget: `${BASE}/companyName/companyNameDataByHotel`,
  companyupdate: `${BASE}/companyName/updateCompanyName`,
  companydelete: `${BASE}/companyName/deleteCompanyName`,
  //company name end
  getAllRoomNoAndStatus: `${BASE}/Dashboard/getRoomNumbersWithRoomIcons`,
  getInvoiceNumberEndpoint: `${BASE}/api/Reservation/generateBookingIdForWalkin?companyName=Walkin`,
  //timeline start
  // getTimelineByDateEndpoint: `${BASE}/Dashboard/hotel-status`,
  getTimelineByDateEndpoint: `${BASE}/Dashboard/hotel-status-by-hotelId`,
  //timeline end
  //Payment Mode Room Configuration
  getPaymentModesEndpoint: `${BASE}/api/admin/paymentModeDataByHotel`,
  addPaymentModesEndpoint: `${BASE}/api/admin/Add-Payment-modes`,
  updatePaymentModesEndpoint: `${BASE}/api/admin/Update-Payment-modes`,
  deletePaymentModesEndpoint: `${BASE}/api/admin/Delete-Payment-modes`,
  //Payment Mode Room Configuration
  //Payment Status Room Configuration
  getPaymentStatusEndpoint: `${BASE}/api/admin/getPaymentDataByHotel`,
  addPaymentStatusEndpoint: `${BASE}/api/admin/Add-Payment-statuses`,
  updatePaymentStatusEndpoint: `${BASE}/api/admin/Update-Payment-statuses`,
  deletePaymentStatusEndpoint: `${BASE}/api/admin/Delete-Payment-statuses`,
  //Payment Status Room Configuration End
  // No Of Persons Room Configuration Start
  getNoOfPersonsEndpoint: `${BASE}/api/admin/NumberOfPersonDataByHotel`,
  postNoOfPersonsEndpoint: `${BASE}/api/admin/Add-No-of-persons`,
  updateNoOfPersonEndpoint: `${BASE}/api/admin/Update-No-of-persons`,
  deleteNoOfPersonEndpoint: `${BASE}/api/admin/Delete-No-of-persons`,
  // No Of Persons Room Configuration End
  getRoomStatusRCEndpoint: `${BASE}/RoomStatus/RoomStatusDataByHotel`,
  addRoomStatusRCEndpoint: `${BASE}/RoomStatus/addRoomStatus`,
  updateRoomStatusRCEndpoint: `${BASE}/RoomStatus/updateRoomStatus`,
  deleteRoomStatusRCEndpoint: `${BASE}/RoomStatus/deleteRoomStatus`,
  //tax Start
  getTaxEndpoint: `${BASE}/Tax/taxDataByHotel`,
  addTaxEndpoint: `${BASE}/Tax/addTax`,
  updateTaxEndpoint: `${BASE}/Tax/updateTax`,
  deleteTaxEndpoint: `${BASE}/Tax/deleteTax`,
  //checkIn by bookingId
  getCheckInByBookingIdEndpoint: `${BASE}/CheckIn/getCheckInDetailsById`,
  //receiptnumber start
  receiptnumberpost: `${BASE}/Receipt/addReceipt`,
  receiptnumberget: `${BASE}/Receipt/receiptDataByHotel`,
  receiptnumberdelete: `${BASE}/Receipt/deleteReceipt`,
  receiptnumberupdate: `${BASE}/Receipt/updateReceipt`,
  //receiptnumber end

  //logouttime start
  logouttimepost: `${BASE}/Logout/TimeLogout`,
  logouttimeget: `${BASE}/Logout/logoutDataByHotel`,
  logouttimedelete: `${BASE}/Logout/DeleteData`,
  logouttimeupdate: `${BASE}/Logout/UpdateTime`,
  //logouttime end

  //refundvoucher start
  refundvoucherpost: `${BASE}/RefundVoucher/SaveVoucher`,
  refundvoucherget: `${BASE}/RefundVoucher/refundvoucherDataByHotel`,
  refundvoucherdelete: `${BASE}/RefundVoucher/DeleteMapping`,
  refundvoucherupdate: `${BASE}/RefundVoucher/updateVoucher`,
  //refundvoucher end
  //trash reservationByBookingId

  latestnewcompanypost: `${BASE}/NewCompany/SaveNewcompany`,
  latestnewcompanyget: `${BASE}/NewCompany/getAll`,
  latestnewcompanydelete: `${BASE}/NewCompany/DeleteData`,
  latestnewcompanyupdate: `${BASE}/NewCompany/updateData`,
  //checkindate start
  // checkindate: `${BASE}/api/Reservation/reservationsbydate`,
  checkindate: `${BASE}/api/Reservation/reservationsbydate`,
  //checkindtae end
  extendcheckindateupdate: `${BASE}/CheckIn/extendCheckIn`,
  //getallavailabilityrooms start
  getallavailabilityroomsget: `${BASE}/RoomAvailability/getAvailableRoomsByHotel`,
  //getallavailabilityrooms end

  //roomshift start
  roomshiftget: `${BASE}/RoomShift/getAllRoomShiftsData`,
  roomshiftpost: `${BASE}/RoomShift/shiftRoom`,
  roomshiftdelete: `${BASE}/RoomShift/deleteRoomShift`,
  roomshiftupdate: `${BASE}/RoomShift/updateRoomShift`,
  //roomshift end

  //getallrooms start
  getallroomsget: `${BASE}/api/Reservation/reservationDetailsByRoomNumber`,
  //getallrooms end
  //updateroommaintenance start
  roommaintenancepost: `${BASE}/UnderMaintanance/update`,
  roommaintenanceget: `${BASE}/UnderMaintanance/getByHotelId`,
  //updateroommaintenance end
  //getallroomshift by roomnumber start
  getallroomshiftget: `${BASE}/RoomShift/getRoomIssues`,
  //getallroomshift by roomnumber end
  //customer visit history start
  customervisithistoryget: `${BASE}/Customer-history/search`,
  //customer visit history end
  //getallroommaintenance start
  // getallroommaintenanceget: `${BASE}/RoomAvailability/getAllRooms`,
  getallroommaintenanceget: `${BASE}/RoomAvailability/getAvailableRoomsByMaintenance`,

  //getallroommaintenance end
  rollBackFromCheckInEndpoint: `${BASE}/checkInManagement/rollbackCheckIn`,
  rollBackFromCheckOutEndpoint: `${BASE}/checkout/rollbackCheckOut`,
  //updatecheckinbybookingid start
  updatecheckinbybookingidget: `${BASE}/CheckIn/getCheckInDetailsById`,
  //updatecheckinbybookingid end

  //reports start
  // additionalReceipt: `${BASE}/Reports/getAdditionalPageReports`,
  additionalReceipt: `${BASE}/Reports/getAdditionalPageReportsByHotelwise`,
  additionalSummary: `${BASE}/Reports/AdditionalServicePaymentSummaryByHotelWise`,
  advanceReceipt: `${BASE}/Reports/getAdvancedPageReportsByHotelWise`,
  advanceSummary: `${BASE}/Reports/AdvancePagePaymentSummaryByHotelWise`,
  presentroomreceiptreport: `${BASE}/Reports/PresentRoomAmountTransactionByHotelWise`,
  presentroomreceiptsummary: `${BASE}/Reports/CheckInPaymentSummaryByHotelwise`,
  transactionReport: `${BASE}/Reports/GetDayAmountTransactionReportByHotelWise`,
  transactionSummary: `${BASE}/Reports/CheckOutPaymentSummaryByHotelWise`,
  restaurantReport: `${BASE}/Reports/getRestaurantReportsByHotelWise`,
  restaurantSummary: `${BASE}/Reports/RestaurantPaymentSummaryHotelWise`,
  //reports end

  //room availability start
  roomavailableget: `${BASE}/RoomAvailability/getroomAvailabilityDataByHotel`,
  roomavailablepost: `${BASE}/RoomAvailability/addRoomsForAvailability`,
  roomavailabledelete: `${BASE}/RoomAvailability/deleteRoomAvailability`,
  roomavailableupdate: `${BASE}/RoomAvailability/updateRoomAvailability`,
  //room availability end

  //add user start
  adduserget: `${BASE}/users/byHotelId`,
  adduserdelete: `${BASE}/users/delete`,
  adduserpost: `${BASE}/users/add`,
  adduserupdate: `${BASE}/users/update`,
  userHistoryEndpoint: `${BASE}/checkout/userHistory`,
  //add user end

  //reservation cancel start  (not used any where)
  reservationcancel: `${BASE}/api/Reservation/Cancelled`,
  getAllReservations: `${BASE}/api/Reservation/getReservationByHotelId`,
  noShowEndpoint: `${BASE}/api/Reservation/NoShow`,
  reservationPostEndpoint: `${BASE}/api/Reservation/addReservation`,
  trashReservationByBookingIdEndpoint: `${BASE}/api/Reservation/deleteReservationbyId`,
  reservationUpdateEndpoint: `${BASE}/api/Reservation/updateReservation`,
  //reservation calcen end

  //header side bar (or) side bar start
  sidebar: `${BASE}/Dashboard/today-status-by-hotel`,
  //header side bar (or) side bar end
  reservationDetailsById: `${BASE}/api/Reservation/getReservationById`,
  updateTariffCheckoutEndpoint: `${BASE}/checkout/UpdateReservationFields`,
  getRolesEndpoint: `${BASE}/AssignRoleToUser/byHotelId`,
  postRolesEndpoint: `${BASE}/AssignRoleToUser/RoleAssign`,
  updateRolesEndpoint: `${BASE}/AssignRoleToUser/updateRoles`,
  deleteRolesEndpoint: `${BASE}/AssignRoleToUser/deleteRoles`,
  //restaurant additional start
  restaurantpost: `${BASE}/RestaurantAdditionalService/addRestaurantService`,
  restaurantget: `${BASE}/RestaurantAdditionalService/additionalserviceDataByHotel`,
  restaurantdelete: `${BASE}/RestaurantAdditionalService/deleteAndTrash`,
  restaurantupdate: `${BASE}/RestaurantAdditionalService/updateRestaurantService`,
  //restaurant additional end
  //hotelname start
  hotelnameget: `${BASE}/HotelNames/HotelNameDataByHotel`,
  hotelnamepost: `${BASE}/HotelNames/addHotelName`,
  hotelnameupdate: `${BASE}/HotelNames/updateHotelName`,
  hotelnamedelete: `${BASE}/HotelNames/deleteHotelName`,
  //hotelname end
  //registration form start
  registrationpost: `${BASE}/hotelRegistrationForm/register`,
  registrationget: `${BASE}/hotelRegistrationForm/getAllHotelRegistratrion`,
  verificationget: `${BASE}/api/verify`,
  //registration form end
  //aadhar verify start
  aadharpost: `${BASE}/hotelRegistrationForm/verifyAadhar`,
  //aadhar verify end
  //pan verify start
  panstart: `${BASE}/hotelRegistrationForm/verifyPan`,
  //pan verify end
  //gst verify start
  gststartpost: `${BASE}/hotelRegistrationForm/verifyGst`,
  //gst verify end
  //forgot password start
  forgotpost: `${BASE}/api/User_UserList/forgotPassword`,
  otppost: `${BASE}/api/User_UserList/verifyForgotPasswordOTP`,
  resetpassword: `${BASE}/api/User_UserList/resetPassword`,
  //forgot password end
  razorpayget: `${BASE}/Subscriptions/getAllSubscriptionsInfo`,
  //hotelicon start
  hoteliconget: `${BASE}/hotelIcon/getAllHotelIcons`,
  hoteliconpost: `${BASE}/hotelIcon/uploadIcon`,
  //hotelicon end
  recentlyLoggedInUser: `${BASE}/users/recently-loggedout`,
  getReservationDetailsByBookingId: `${BASE}/Advanced/getReservationByBookingId`,
  //checkout
  getCheckoutEndpoint: `${BASE}/checkout/getAllCheckouts`,
  postCheckoutEndpoint: `${BASE}/checkout/SaveCheckOut`,
  updateFewFieldsCheckoutEndpoint: `${BASE}/checkout/UpdateCheckOutFewFields`,
  deleteCheckoutEndpoint: `${BASE}/checkout/deleteByBookingId`,
  //trash list
  getReservationTrashEndpoint: `${BASE}/api/Reservation/getByHotelId`,
  getAdvanceTrashEndpoint: `${BASE}/Advanced/getByHotelId`,
  getAdditionalServicesTrashEndpoint: `${BASE}/AdditionalService/getDataByHotelId`,
  getRestaurantServicesTrashEndpoint: `${BASE}/RestaurantAdditionalService/getByHotelId`,
  //trash restore
  restoreReservationTrashEndpoint: `${BASE}/api/Reservation/rollbackbyId`,
  restoreAdvanceTrashEndpoint: `${BASE}/Advanced/restoreByIdFromTrash`,
  restoreAdditionalServiceTrashEndpoint: `${BASE}/AdditionalService/rollbackTrashDataIntoAdditionalServiceById`,
  restoreRestaurantServiceTrashEndpoint: `${BASE}/RestaurantAdditionalService/rollbackFromTrash`,
  //trash delete permanently
  deleteReservationTrashEndpoint: `${BASE}/api/Reservation/deleteTrashData`,
  deleteAdvanceTrashEndpoint: `${BASE}/Advanced/deleteAdvancedPageTrashData`,
  deleteAdditionalServiceTrashEndpoint: `${BASE}/AdditionalService/deleteAdditionalServiceTrashData`,
  deleteRestaurantServiceTrashEndpoint: `${BASE}/RestaurantAdditionalService/deleteRestaurantTrashData`,
};

export default endpoints;
