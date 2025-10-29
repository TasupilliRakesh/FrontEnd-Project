import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";
const { token } = getAuthData();

export const postAadharType = createAsyncThunk(
  "aadharType/post",
  async (aadharTypePostJSON) => {
    const userData = JSON.parse(localStorage.getItem("loginData"));
    try {
      const response = await axios.post(
        endpoints.aadharpost,
        aadharTypePostJSON
        // {
        //   headers: {
        //     Authorization: `Bearer ${userData.token}`,
        //   },
        // }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  postData: {
    postAadharTypeData: [],
    aadharTypeDataPostStatus: statusCodes.IDLE,
  },
};

const aadharTypeSlice = createSlice({
  name: "aadharType",
  initialState,
  //   reducers: {
  //     resetLatestnewcompanyReducers: () => initialState,
  //   },
  extraReducers: (builder) => {
    builder.addCase(postAadharType.pending, (state) => {
      state.postData.aadharTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postAadharType.fulfilled, (state, action) => {
      state.postData.postAadharTypeData = action.payload;
      state.postData.aadharTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postAadharType.rejected, (state, action) => {
      state.postData.postAadharTypeData = action.error.message;
      state.postData.aadharTypeDataPostStatus = statusCodes.ERROR;
    });
  },
});

// export const { resetLatestnewcompanyReducers } =
//   latestnewcompanyTypeSlice.actions;
export default aadharTypeSlice.reducer;
