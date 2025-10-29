import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { fetchCheckInDetailsByBookingId } from ".././../redux/reducers/getCheckinDetails";
import { fetchBookingType } from "../../redux/reducers/bookingIdTypeSlice";
import { fetchAdditionalBookingType } from "../../redux/reducers/additionalbookingidTypeSlice";
import { fetchAdvanceByBookingId } from "./advanceBybookingidTypeSlice";
import { fetchRestaurantAdditionalType } from "./restrauntadditionalTypeSlice";

// export const fetchCheckOutCompleteData = createAsyncThunk(
//   "checkOutCompleteData/get",
//   async (checkOutCompleteDataJSON) => {
//     try {
//       const response = await axios.get(
//         `${endpoints.getTariffByCompanyEndpoint}?companyName=${tariffJSON.companyName}&bookingType=${tariffJSON.bookingType}`
//       );
//       console.log("data from reducer", response.data);
//       return response.data.data[0];
//     } catch (e) {
//       console.log("error in the reducer is ", e);
//       throw { message: e.response.data };
//     }
//   }
// );

export const fetchCheckOutCompleteData = createAsyncThunk(
  "checkOutCompleteData/fetch",
  async (bookingId, { dispatch }) => {
    try {
      const allPromises = [];
      allPromises.push(dispatch(fetchCheckInDetailsByBookingId(bookingId)));
      allPromises.push(dispatch(fetchBookingType(bookingId)));
      allPromises.push(dispatch(fetchAdditionalBookingType(bookingId)));
      allPromises.push(dispatch(fetchAdvanceByBookingId(bookingId)));
      allPromises.push(dispatch(fetchRestaurantAdditionalType()));
      const response = await Promise.all(allPromises);
      return response;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  checkOutCompleteData: {},
  checkOutCompleteDataFetchStatus: statusCodes.IDLE,
};

const checkOutCompleteDataSlice = createSlice({
  name: "checkOutCompleteData",
  initialState,
  reducers: {
    resetCheckOutCompleteData: (state) => {
      state.checkOutCompleteData = [];
      state.checkOutCompleteDataFetchStatus = statusCodes.IDLE;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchCheckOutCompleteData.pending, (state) => {
      state.checkOutCompleteDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchCheckOutCompleteData.fulfilled, (state, action) => {
      state.checkOutCompleteData = action.payload;
      state.checkOutCompleteDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchCheckOutCompleteData.rejected, (state, action) => {
      state.checkOutCompleteData = action.error.message;
      state.checkOutCompleteDataFetchStatus = statusCodes.ERROR;
    });
  },
});

export const { resetCheckOutCompleteData } = checkOutCompleteDataSlice.actions;
export default checkOutCompleteDataSlice.reducer;
