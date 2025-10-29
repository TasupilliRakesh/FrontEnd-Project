import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";
const { token } = getAuthData();

export const postGSTType = createAsyncThunk(
  "gstType/post",
  async (gstTypePostJSON) => {
    const userData = JSON.parse(localStorage.getItem("loginData"));
    try {
      const response = await axios.post(
        endpoints.gststartpost,
        gstTypePostJSON
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  postData: {
    postGstTypeData: [],
    gstTypeDataPostStatus: statusCodes.IDLE,
  },
};

const gstTypeSlice = createSlice({
  name: "gstType",
  initialState,
  //   reducers: {
  //     resetLatestnewcompanyReducers: () => initialState,
  //   },
  extraReducers: (builder) => {
    builder.addCase(postGSTType.pending, (state) => {
      state.postData.gstTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postGSTType.fulfilled, (state, action) => {
      state.postData.postGstTypeData = action.payload;
      state.postData.gstTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postGSTType.rejected, (state, action) => {
      state.postData.postGstTypeData = action.error.message;
      state.postData.gstTypeDataPostStatus = statusCodes.ERROR;
    });
  },
});

// export const { resetLatestnewcompanyReducers } =
//   latestnewcompanyTypeSlice.actions;
export default gstTypeSlice.reducer;
