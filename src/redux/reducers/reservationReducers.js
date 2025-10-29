import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";
const userData = JSON.parse(localStorage.getItem("loginData"));
export const fetchreservation = createAsyncThunk("reservation / ", async () => {
  try {
    const { hotelId } = getAuthData();
    const response = await axios.get(
      `${endpoints.getAllReservations}/${hotelId}`,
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
});
export const postreservation = createAsyncThunk(
  "reservation   /post   ",
  async (reservation) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const { hotelId } = getAuthData();
      const response = await axios.post(
        `${endpoints.reservationPostEndpoint}?hotelId=${hotelId}`,
        reservation,
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data.message };
    }
  }
);
export const deletereservation = createAsyncThunk(
  "reservation/delete ",
  async (bookingId) => {
    try {
      const response = await axios.delete(
        // `https://hotel.nssorg.com/NSS/api/Reservation/deleteReservation?id=${bookingId}`,
        `${endpoints.trashReservationByBookingIdEndpoint}?id=${bookingId}`,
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
export const updatereservation = createAsyncThunk(
  "reservationsType/put ",
  async (reservation) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.put(
        `${endpoints.reservationUpdateEndpoint}?id=${reservation.id}`,
        reservation,

        //   {

        //   headers :{

        //     Authorization :

        //       `Bearer ${userData.token   }`,

        //   },

        // },

        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );

      return response.data;
    } catch (e) {
      throw { message: e.response.data.message };
    }
  }
);

const initialState = {
  fetchData: {
    fetchreservationData: [],
    reservationDataFetchMode: statusCodes.IDLE,
  },
  postData: {
    postreservationData: [],
    reservationDataPostMode: statusCodes.IDLE,
  },
  putData: {
    putreservationData: [],
    reservationDataPutMode: statusCodes.IDLE,
  },
  deleteData: {
    deletereservationData: [],
    reservationDataDeleteMode: statusCodes.IDLE,
  },
};

const reservationSlice = createSlice({
  name: "reservation",
  initialState,
  reducers: {
    resetReservationState: (state) => {
      state.fetchData.fetchreservationData = [];
      state.fetchData.reservationDataFetchMode = statusCodes.IDLE;

      state.postData.postreservationData = [];
      state.postData.reservationDataPostMode = statusCodes.IDLE;

      state.putData.putreservationData = [];
      state.putData.reservationDataPutMode = statusCodes.IDLE;

      state.deleteData.deletereservationData = [];
      state.deleteData.reservationDataDeleteMode = statusCodes.IDLE;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(fetchreservation.pending, (state) => {
      state.fetchData.reservationDataFetchMode = statusCodes.LOADING;
    });
    builder.addCase(fetchreservation.fulfilled, (state, action) => {
      state.fetchData.fetchreservationData = action.payload;
      state.fetchData.reservationDataFetchMode = statusCodes.SUCCESS;
    });
    builder.addCase(fetchreservation.rejected, (state, action) => {
      state.fetchData.fetchreservationData = action.error.message;
      state.fetchData.reservationDataFetchMode = statusCodes.ERROR;
    });
    builder.addCase(postreservation.pending, (state) => {
      state.postData.reservationDataPostMode = statusCodes.LOADING;
    });
    builder.addCase(postreservation.fulfilled, (state, action) => {
      state.postData.postreservationData = action.payload;
      state.postData.reservationDataPostMode = statusCodes.SUCCESS;
    });
    builder.addCase(postreservation.rejected, (state, action) => {
      state.postData.postreservationData = action.error.message;
      state.postData.reservationDataPostMode = statusCodes.ERROR;
    });
    builder.addCase(updatereservation.pending, (state) => {
      state.putData.reservationDataPutMode = statusCodes.LOADING;
    });
    builder.addCase(updatereservation.fulfilled, (state, action) => {
      state.putData.putreservationData = action.payload;
      state.putData.reservationDataPutMode = statusCodes.SUCCESS;
    });

    builder.addCase(updatereservation.rejected, (state, action) => {
      state.putData.putreservationData = action.error.message;
      state.putData.reservationDataPutMode = statusCodes.ERROR;
    });
    builder.addCase(deletereservation.pending, (state) => {
      state.deleteData.reservationDataDeleteMode = statusCodes.LOADING;
    });
    builder.addCase(deletereservation.fulfilled, (state, action) => {
      state.deleteData.deletereservationData = action.payload;
      state.deleteData.reservationDataDeleteMode = statusCodes.SUCCESS;
    });

    builder.addCase(deletereservation.rejected, (state, action) => {
      state.deleteData.deletereservationData = action.error.message;
      state.deleteData.reservationDataDeleteMode = statusCodes.ERROR;
    });
  },
});
export const { resetReservationState } = reservationSlice.actions;
export default reservationSlice.reducer;
