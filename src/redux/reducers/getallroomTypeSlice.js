import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";

export const fetchGetallroomsType = createAsyncThunk(
  "getallroomsType/put",
  async (getallroomsTypeUpdateJSON) => {
    try {
      const response = await axios.get(
        `${endpoints.getallroomsget}?roomNumber=${getallroomsTypeUpdateJSON}`
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  fetchData: {
    fetchGetallroomsTypeData: [],
    getallroomsTypeDataFetchStatus: statusCodes.IDLE,
  },
};

// Slice
const getallroomsgetTypeSlice = createSlice({
  name: "getallroomsgetType",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchGetallroomsType.pending, (state) => {
        state.fetchData.getallroomsTypeDataFetchStatus = statusCodes.LOADING;
      })
      .addCase(fetchGetallroomsType.fulfilled, (state, action) => {
        state.fetchData.fetchGetallroomsTypeData = action.payload;
        state.fetchData.getallroomsTypeDataFetchStatus = statusCodes.SUCCESS;
      })
      .addCase(fetchGetallroomsType.rejected, (state, action) => {
        state.fetchData.fetchGetallroomsTypeData = action.payload;
        state.fetchData.getallroomsTypeDataFetchStatus = statusCodes.ERROR;
      });
  },
});

export default getallroomsgetTypeSlice.reducer;
