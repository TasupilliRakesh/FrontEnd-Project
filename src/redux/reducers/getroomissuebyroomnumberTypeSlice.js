import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";

export const fetchGetallroomshiftType = createAsyncThunk(
  "getallroomshiftType/put",
  async (getallroomshiftTypeUpdateJSON) => {
    try {
      const response = await axios.get(
        `${endpoints.getallroomshiftget}?roomNo=${getallroomshiftTypeUpdateJSON}`
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  fetchData: {
    fetchGetallroomshiftTypeData: [],
    getallroomshiftTypeDataFetchStatus: statusCodes.IDLE,
  },
};

// Slice
const getallroomshiftgetTypeSlice = createSlice({
  name: "getallroomshiftgetType",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchGetallroomshiftType.pending, (state) => {
        state.fetchData.getallroomshiftTypeDataFetchStatus =
          statusCodes.LOADING;
      })
      .addCase(fetchGetallroomshiftType.fulfilled, (state, action) => {
        state.fetchData.fetchGetallroomshiftTypeData = action.payload;
        state.fetchData.getallroomshiftTypeDataFetchStatus =
          statusCodes.SUCCESS;
      })
      .addCase(fetchGetallroomshiftType.rejected, (state, action) => {
        state.fetchData.fetchGetallroomshiftTypeData = action.payload;
        state.fetchData.getallroomshiftTypeDataFetchStatus = statusCodes.ERROR;
      });
  },
});

export default getallroomshiftgetTypeSlice.reducer;
