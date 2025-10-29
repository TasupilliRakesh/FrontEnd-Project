import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";

export const trashReservationByBookingId = createAsyncThunk(
  "trashReservationByBookingId/delete",
  async (bookingId) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));

      const response = await axios.delete(
        `${endpoints.trashReservationByBookingIdEndpoint}?bookingId=${bookingId}`,
        null,
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  trashReservationData: {},
  trashReservationTrashStatus: statusCodes.IDLE,
  trashReservationError: "",
};

const trashReservationSlice = createSlice({
  name: "trashReservation",
  initialState,
  reducers: {
    resetTrashReservationDetails: (state) => {
      state.trashReservationData = {};
      state.trashReservationTrashStatus = statusCodes.IDLE;
      state.trashReservationError = "";
    },
  },
  extraReducers: (builder) => {
    builder.addCase(trashReservationByBookingId.pending, (state) => {
      state.trashReservationTrashStatus = statusCodes.LOADING;
    });
    builder.addCase(trashReservationByBookingId.fulfilled, (state, action) => {
      state.trashReservationData = action.payload;
      state.trashReservationTrashStatus = statusCodes.SUCCESS;
    });
    builder.addCase(trashReservationByBookingId.rejected, (state, action) => {
      state.trashReservationError = action.error.message;
      state.trashReservationTrashStatus = statusCodes.ERROR;
    });
  },
});

export const { resetTrashReservationDetails } = trashReservationSlice.actions;
export default trashReservationSlice.reducer;
