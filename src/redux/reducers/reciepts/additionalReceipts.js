import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const userData = JSON.parse(localStorage.getItem("loginData"));

export const fetchAdditionalRecieptReport = createAsyncThunk(
  "additionalReceipts/fetchReport", // Changed to be more descriptive and consistent
  async (dates, { rejectWithValue }) => {
    try {
      const { startingDate, endingDate } = dates;
      const { hotelId } = getAuthData();
      // console.log(`Fetching Additional Report from: https://hotel.nssorg.com/NSS/Reports/getAdditionalPageReports?StartDate=${startingDate}&EndDate=${endingDate}`);
      const response = await axios.get(
        // `https://hotel.nssorg.com/NSS/Reports/getAdditionalPageReports?StartDate=${startingDate}&EndDate=${endingDate}`
        `${endpoints.additionalReceipt}?StartDate=${startingDate}&EndDate=${endingDate}&hotelId=${hotelId}`
        // Uncomment below if authentication is needed
        /*
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
        */
      );
      // console.log("Additional Report Response:", response.data);
      return response.data;
    } catch (error) {
      // console.error("Error fetching additional receipt report:", error);
      return rejectWithValue(
        error.response?.data || error.message || "Failed to fetch report"
      );
    }
  }
);

const initialState = {
  reportData: {
    // Renamed from 'fetchData' to 'reportData' for clarity in the slice
    data: [],
    status: statusCodes.IDLE, // Renamed from roomAvailabilityDataFetchMode for clarity
    error: null,
  },
};

const additionalReceiptsSlice = createSlice({
  name: "additionalReceipts", // <--- IMPORTANT: Ensure this matches the key in your rootReducer
  initialState,
  reducers: {
    resetAdditionalReceiptsState: (state) => {
      state.reportData.data = [];
      state.reportData.status = statusCodes.IDLE;
      state.reportData.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdditionalRecieptReport.pending, (state) => {
        state.reportData.status = statusCodes.LOADING;
        state.reportData.error = null;
      })
      .addCase(fetchAdditionalRecieptReport.fulfilled, (state, action) => {
        state.reportData.status = statusCodes.SUCCESS;
        state.reportData.data = action.payload;
        state.reportData.error = null;
      })
      .addCase(fetchAdditionalRecieptReport.rejected, (state, action) => {
        state.reportData.status = statusCodes.ERROR;
        state.reportData.data = [];
        state.reportData.error = action.payload || action.error.message;
      });
  },
});
export const { resetAdditionalReceiptsState } = additionalReceiptsSlice.actions;
export default additionalReceiptsSlice.reducer;
