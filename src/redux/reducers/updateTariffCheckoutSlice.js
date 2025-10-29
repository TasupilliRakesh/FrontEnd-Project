import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import endpoints from "../../components/endpoints/endpoints";
import axios from "axios";
import statusCodes from "../../utils/statusCodes";

export const updateTariffCheckout = createAsyncThunk(
  "updateTariffCheckout/update",
  async (updateTariffJSON) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.put(
        `${endpoints.updateTariffCheckoutEndpoint}?bookingId=${updateTariffJSON.bookingId}`,
        updateTariffJSON,
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response?.data?.message || "Something went wrong!" };
    }
  }
);

const initialState = {
  updateTariffData: "",
  updateTariffStatus: statusCodes.IDLE,
  updateTariffError: "",
};

const updateTariffCheckoutSlice = createSlice({
  name: "updateTariffCheckout",
  initialState,
  reducers: {
    resetUpdateTariffCheckout: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(updateTariffCheckout.pending, (state) => {
      state.updateTariffStatus = statusCodes.LOADING;
    });
    builder.addCase(updateTariffCheckout.fulfilled, (state, action) => {
      state.updateTariffStatus = statusCodes.SUCCESS;
      state.updateTariffData = action.payload;
    });
    builder.addCase(updateTariffCheckout.rejected, (state, action) => {
      state.updateTariffError = statusCodes.ERROR;
      state.updateTariffStatus = action.error;
    });
  },
});

export const { resetUpdateTariffCheckout } = updateTariffCheckoutSlice.actions;
export default updateTariffCheckoutSlice.reducer;
