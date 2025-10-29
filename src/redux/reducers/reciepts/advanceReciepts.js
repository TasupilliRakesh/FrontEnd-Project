import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import endpoints from "../../../components/endpoints/endpoints";
import { getAuthData } from "../../../utils/userData";
import axios from "axios";

//import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
export const fetchAdvanceRecieptReport = createAsyncThunk(
  "roomAvailability   / ",
  async (a) => {
    try {
      const startingDate = a.startingDate;

      const endingDate = a.endingDate;

      const { hotelId } = getAuthData();

      const response = await axios.get(
        // `https://hotel.nssorg.com/NSS/Reports/getAdvancedPageReports?StartDate=${startingDate}&EndDate=${endingDate}`
        `${endpoints.advanceReceipt}?StartDate=${startingDate}&EndDate=${endingDate}&hotelId=${hotelId}`
        //,{
        //   headers: {
        //     Authorization: `Bearer ${userData.token}`,
        //   },
        // }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
    // try {
    //   console.log ("gone into get");
    //   const response = await axios .get (
    //       `https://hotel.nssorg.com/NSS/Reports/getAdvancedPageReports?StartDate=2025-04-25&EndDate=2025-06-10`,
    //     // {
    //     //   headers: {
    //     //     Authorization: `Bearer ${userData.token}`,
    //     //   },
    //     // }
    //   );
    //   console.log("came out of  get response", response);
    //   return response.data;
    // }catch (e ){
    //   console.log("inside catchs ", e);
    //   throw { message: e.response.data };
    // }
  }
);

const initialState = {
  fetchData: {
    fetchAdvanceRecieptReportData: [],
    roomAvailabilityDataFetchMode: statusCodes.IDLE,
  },
};
const roomAvailabilitySlice = createSlice({
  name: "roomAvailability   ",
  initialState,
  reducers: {
    resetroomAvailabilityState: (states) => {
      states.fetchData.fetchAdvanceRecieptReportData = [];
      states.fetchData.roomAvailabilityDataFetchMode = statusCodes.IDLE;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(fetchAdvanceRecieptReport.pending, (state) => {
      state.fetchData.roomAvailabilityDataFetchMode = statusCodes.LOADING;
    });
    builder.addCase(fetchAdvanceRecieptReport.fulfilled, (state, action) => {
      state.fetchData.fetchAdvanceRecieptReportData = action.payload;
      state.fetchData.roomAvailabilityDataFetchMode = statusCodes.SUCCESS;
    });
    builder.addCase(fetchAdvanceRecieptReport.rejected, (state, action) => {
      state.fetchData.fetchAdvanceRecieptReportData = action.error.message;
      state.fetchData.roomAvailabilityDataFetchMode = statusCodes.ERROR;
    });
  },
});
export const { resetroomAvailabilityState } = roomAvailabilitySlice.actions;
export default roomAvailabilitySlice.reducer;
