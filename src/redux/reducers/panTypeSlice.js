import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";
const { token } = getAuthData();

export const postPanType = createAsyncThunk(
  "panType/post",
  async (panTypePostJSON) => {
    const userData = JSON.parse(localStorage.getItem("loginData"));
    try {
      const response = await axios.post(endpoints.panstart, panTypePostJSON);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  postData: {
    postPanTypeData: [],
    panTypeDataPostStatus: statusCodes.IDLE,
  },
};

const panTypeSlice = createSlice({
  name: "panType",
  initialState,
  //   reducers: {
  //     resetLatestnewcompanyReducers: () => initialState,
  //   },
  extraReducers: (builder) => {
    builder.addCase(postPanType.pending, (state) => {
      state.postData.panTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postPanType.fulfilled, (state, action) => {
      state.postData.postPanTypeData = action.payload;
      state.postData.panTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postPanType.rejected, (state, action) => {
      state.postData.postPanTypeData = action.error.message;
      state.postData.panTypeDataPostStatus = statusCodes.ERROR;
    });
  },
});

// export const { resetLatestnewcompanyReducers } =
//   latestnewcompanyTypeSlice.actions;
export default panTypeSlice.reducer;
