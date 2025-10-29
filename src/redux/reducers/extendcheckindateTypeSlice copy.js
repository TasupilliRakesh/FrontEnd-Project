import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";

export const updateExtendcheckindateType = createAsyncThunk(
  "extendcheckindateType/put",
  async (extendcheckindateTypeUpdateJSON) => {
    // console.log('date........', extendcheckindateTypeUpdateJSON)
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.put(
        `${endpoints.extendcheckindateupdate}/${extendcheckindateTypeUpdateJSON.bookingId}?newCheckoutDate=${extendcheckindateTypeUpdateJSON.extendedCheckoutDate}`,
        null,
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      //   console.log('date fnal update........', response)
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  putData: {
    putExtendcheckindateTypeData: [],
    extendcheckindateTypeDataPutStatus: statusCodes.IDLE,
  },
};

const extendcheckindateTypeSlice = createSlice({
  name: "extendcheckindateType",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(updateExtendcheckindateType.pending, (state) => {
      state.putData.extendcheckindateTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateExtendcheckindateType.fulfilled, (state, action) => {
      //   console.log("Updated Fix Type:", action.payload);
      state.putData.putExtendcheckindateTypeData = action.payload;
      state.putData.extendcheckindateTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateExtendcheckindateType.rejected, (state, action) => {
      state.putData.putExtendcheckindateTypeData = action.error.message;
      state.putData.extendcheckindateTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default extendcheckindateTypeSlice.reducer;
