import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";

export const fetchRoomList = createAsyncThunk("roomsList/get", async () => {
  try {
    const response = await axios.get(endpoints.getRoomsListEndpoint);
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

const initialState = {
  fetchData: {
    roomsListData: [],
    roomsListDataFetchStatus: statusCodes.IDLE,
  },
};

const roomListSlice = createSlice({
  name: "roomsList",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchRoomList.pending, (state) => {
      state.fetchData.roomsListDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchRoomList.fulfilled, (state, action) => {
      state.fetchData.roomsListData = action.payload;
      state.fetchData.roomsListDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchRoomList.rejected, (state, action) => {
      state.fetchData.roomsListData = action.error.message;
      state.fetchData.roomsListDataFetchStatus = statusCodes.ERROR;
    });
  },
});

export default roomListSlice.reducer;
