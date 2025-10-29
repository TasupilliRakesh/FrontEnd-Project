import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";

export const getReservationTrash = createAsyncThunk(
  "reservation/get",
  async () => {
    try {
      const { hotelId } = getAuthData();
      const response = await axios.get(
        `${endpoints.getReservationTrashEndpoint}?hotelId=${hotelId}`
      );
      return response.data;
    } catch (e) {
      return { message: e.response.data };
    }
  }
);

export const getAdvanceTrash = createAsyncThunk(
  "advanceTrash/get",
  async () => {
    try {
      const { hotelId } = getAuthData();
      const response = await axios.get(
        `${endpoints.getAdvanceTrashEndpoint}?hotelId=${hotelId}`
      );
      return response.data;
    } catch (e) {
      return { message: e.response.data };
    }
  }
);

export const getAdditionalServicesTrash = createAsyncThunk(
  "additionalServiceTrash/get",
  async () => {
    try {
      const { hotelId } = getAuthData();
      const response = await axios.get(
        `${endpoints.getAdditionalServicesTrashEndpoint}?hotelId=${hotelId}`
      );
      return response.data;
    } catch (e) {
      return { message: e.response.data };
    }
  }
);

export const getRestaurantServicesTrash = createAsyncThunk(
  "restaurantServiceTrash/get",
  async () => {
    try {
      const { hotelId } = getAuthData();
      const response = await axios.get(
        `${endpoints.getRestaurantServicesTrashEndpoint}?hotelId=${hotelId}`
      );
      return response.data;
    } catch (e) {
      return { message: e.response.data };
    }
  }
);

export const getTrashDetails = createAsyncThunk("trash/get", async () => {
  try {
    const userData = JSON.parse(localStorage.getItem("loginData"));
    const response = await axios.get(`${endpoints.advanceDetailsGetById}`, {
      headers: {
        Authorization: `Bearer ${userData.token}`,
      },
    });
    return response.data.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

const initialState = {
  trashData: "",
  trashDataFetchStatus: statusCodes.IDLE,
  trashDataFetchError: "",
  reservationTrashDetails: {
    reservationTrashData: [],
    reservationTrashFetchStatus: statusCodes.IDLE,
    reservationTrashFetchError: "",
  },
  advanceTrashDetails: {
    advanceTrashData: [],
    advanceTrashFetchStatus: statusCodes.IDLE,
    advanceTrashFetchError: "",
  },
  additionalServicesTrashDetails: {
    additionalServicesTrashData: [],
    additionalServicesTrashFetchStatus: statusCodes.IDLE,
    additionalServicesTrashFetchError: "",
  },
  restaurantServicesTrashDetails: {
    restaurantServicesTrashData: [],
    restaurantServicesTrashFetchStatus: statusCodes.IDLE,
    restaurantServicesTrashFetchError: "",
  },
};

const restoreFromTrashSlice = createSlice({
  name: "trash",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(getTrashDetails.pending, (state) => {
      state.restoreFromTrashData = "";
      state.restoreFromTrashStatus = statusCodes.LOADING;
    });
    builder.addCase(getTrashDetails.fulfilled, (state, action) => {
      state.restoreFromTrashData = action.payload;
      state.restoreFromTrashStatus = statusCodes.SUCCESS;
    });
    builder.addCase(getTrashDetails.rejected, (state, action) => {
      state.restoreFromTrashError = action.error.message;
      state.restoreFromTrashStatus = statusCodes.ERROR;
    });
    builder.addCase(getAdvanceTrash.pending, (state) => {
      state.advanceTrashDetails.advanceTrashFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(getAdvanceTrash.fulfilled, (state, action) => {
      state.advanceTrashDetails.advanceTrashData = action.payload;
      state.advanceTrashDetails.advanceTrashFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(getAdvanceTrash.rejected, (state, action) => {
      state.advanceTrashDetails.advanceTrashFetchError = action.error;
      state.advanceTrashDetails.advanceTrashFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(getAdditionalServicesTrash.pending, (state) => {
      state.additionalServicesTrashDetails.additionalServicesTrashFetchStatus =
        statusCodes.LOADING;
    });
    builder.addCase(getAdditionalServicesTrash.fulfilled, (state, action) => {
      state.additionalServicesTrashDetails.additionalServicesTrashData =
        action.payload;
      state.additionalServicesTrashDetails.additionalServicesTrashFetchStatus =
        statusCodes.SUCCESS;
    });
    builder.addCase(getAdditionalServicesTrash.rejected, (state, action) => {
      state.restaurantServicesTrashDetails.restaurantServicesTrashFetchError =
        action.error;
      state.restaurantServicesTrashDetails.restaurantServicesTrashFetchStatus =
        statusCodes.ERROR;
    });
    builder.addCase(getRestaurantServicesTrash.pending, (state) => {
      state.restaurantServicesTrashDetails.restaurantServicesTrashFetchStatus =
        statusCodes.LOADING;
    });
    builder.addCase(getRestaurantServicesTrash.fulfilled, (state, action) => {
      state.restaurantServicesTrashDetails.restaurantServicesTrashData =
        action.payload;
      state.restaurantServicesTrashDetails.restaurantServicesTrashFetchStatus =
        statusCodes.SUCCESS;
    });
    builder.addCase(getRestaurantServicesTrash.rejected, (state, action) => {
      state.restaurantServicesTrashDetails.restaurantServicesTrashFetchError =
        action.error;
      state.restaurantServicesTrashDetails.restaurantServicesTrashFetchStatus =
        statusCodes.ERROR;
    });
    builder.addCase(getReservationTrash.pending, (state) => {
      state.reservationTrashDetails.reservationTrashFetchStatus =
        statusCodes.LOADING;
    });
    builder.addCase(getReservationTrash.fulfilled, (state, action) => {
      state.reservationTrashDetails.reservationTrashData = action.payload;
      state.reservationTrashDetails.reservationTrashFetchStatus =
        statusCodes.SUCCESS;
    });
    builder.addCase(getReservationTrash.rejected, (state, action) => {
      state.reservationTrashDetails.reservationTrashFetchError = action.error;
      state.reservationTrashDetails.reservationTrashFetchStatus =
        statusCodes.ERROR;
    });
  },
});

export default restoreFromTrashSlice.reducer;
