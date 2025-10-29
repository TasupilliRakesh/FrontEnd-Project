import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";
const { token } = getAuthData();

export const updatereservationcancelType = createAsyncThunk(
  "updatereservationcancelType/put",
  async (reservationcancelTypeUpdateJSON) => {
    try {
      const response = await axios.put(
        `${endpoints.reservationcancel}`,
        reservationcancelTypeUpdateJSON,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      // console.log('came out of response', response.data)
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  putData: {
    putReservationcancelTypeData: [],
    reservationcancelTypeDataPutStatus: statusCodes.IDLE,
  },
};

const reservationcancelTypeSlice = createSlice({
  name: "reservationcancelType",
  initialState,
  //   reducers: {
  //     resetLatestnewcompanyReducers: () => initialState,
  //   },
  extraReducers: (builder) => {
    builder.addCase(updatereservationcancelType.pending, (state) => {
      state.putData.reservationcancelTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updatereservationcancelType.fulfilled, (state, action) => {
      state.putData.putReservationcancelTypeData = action.payload;
      state.putData.reservationcancelTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updatereservationcancelType.rejected, (state, action) => {
      state.putData.putReservationcancelTypeData = action.error.message;
      state.putData.reservationcancelTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});

// export const { resetLatestnewcompanyReducers } =
//   latestnewcompanyTypeSlice.actions;
export default reservationcancelTypeSlice.reducer;
