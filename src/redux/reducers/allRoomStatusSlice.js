import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";

const formatResponse = (response) => {
  return response.map((item) => ({
    statusImages: [item.icon],
    roomNumber: item.roomNumber,
    availabilityStatus: item.status,
  }));
};

export const fetchRoomNoAndStatus = createAsyncThunk(
  "roomNoAndStatus/fetch",
  async () => {
    try {
      const todayDate = new Date().toISOString().split("T")[0];
      const { hotelId } = getAuthData();
      const response = await axios.get(
        `${endpoints.getTimelineByDateEndpoint}?date=${todayDate}&hotelId=${hotelId}`
      );
      const alteredResponse = formatResponse(response.data.roomStatuses);
      return alteredResponse;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  roomNoAndStatusData: [],
  roomNoAndStatusFetchStatus: statusCodes.IDLE,
};

const allRoomStatusAndSlice = createSlice({
  name: "roomStatusAndSlice",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchRoomNoAndStatus.pending, (state) => {
      state.roomNoAndStatusFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchRoomNoAndStatus.fulfilled, (state, action) => {
      state.roomNoAndStatusData = action.payload;
      state.roomNoAndStatusFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchRoomNoAndStatus.rejected, (state, action) => {
      state.roomNoAndStatusData = action.error.message;
      state.roomNoAndStatusFetchStatus = statusCodes.ERROR;
    });
  },
});

export default allRoomStatusAndSlice.reducer;
