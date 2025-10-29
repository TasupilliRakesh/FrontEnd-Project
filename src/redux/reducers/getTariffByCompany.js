import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";

export const fetchTariffDetails = createAsyncThunk(
  "tariffByCompany/get",
  async (tariffJSON) => {
    try {
      const response = await axios.get(
        `${endpoints.getTariffByCompanyEndpoint}?companyName=${tariffJSON.companyName}&bookingType=${tariffJSON.bookingType}`
      );
      return response.data.data[0];
    } catch (e) {
      throw { message: e.response.data.message };
    }
  }
);

const initialState = {
  tariffDetails: {},
  tariffDetailsFetchStatus: statusCodes.IDLE,
};

const tariffByCompanySlice = createSlice({
  name: "tariffByCompany",
  initialState,
  reducers: {
    resetTariffDetails: (state) => {
      state.tariffDetails = {};
      state.tariffDetailsFetchStatus = statusCodes.IDLE;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchTariffDetails.pending, (state) => {
      state.tariffDetailsFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchTariffDetails.fulfilled, (state, action) => {
      state.tariffDetails = action.payload;
      state.tariffDetailsFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchTariffDetails.rejected, (state, action) => {
      state.tariffDetails = action.error.message;
      state.tariffDetailsFetchStatus = statusCodes.ERROR;
    });
  },
});

export const { resetTariffDetails } = tariffByCompanySlice.actions;
export default tariffByCompanySlice.reducer;
