import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";

export const fetchTimelineData = createAsyncThunk(
  "timeline/fetch",
  async (date) => {
    try {
      const { hotelId } = getAuthData();
      const response = await axios.get(
        `${endpoints.getTimelineByDateEndpoint}?date=${date}&hotelId=${hotelId}`
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  timelineData: [],
  timelineDataFetchStatus: statusCodes.IDLE,
};

const TimelineSlice = createSlice({
  name: "timeline",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchTimelineData.pending, (state) => {
      state.timelineDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchTimelineData.fulfilled, (state, action) => {
      state.timelineData = action.payload;
      state.timelineDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchTimelineData.rejected, (state, action) => {
      state.timelineData = action.error.message;
      state.timelineDataFetchStatus = statusCodes.ERROR;
    });
  },
});

export default TimelineSlice.reducer;
