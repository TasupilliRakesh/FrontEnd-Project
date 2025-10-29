import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();

export const fetchBookingId = createAsyncThunk("bookingId/get", async () => {
  try {
    const { token } = getAuthData();
    const userData = getAuthData();
    const { hotelId } = userData;
    const response = await axios.get(`${endpoints.getBookingIdEndpoint}/${hotelId}`);
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

export const postBookingId = createAsyncThunk(
  "bookingId/post",
  async (bookingIdPostJSON) => {
    try {
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;

      const response = await axios.post(
        `${endpoints.postBookingIdEndpoint}?hotelId=${hotelId}`,
        bookingIdPostJSON,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const updateBookingId = createAsyncThunk(
  "bookingId/put",
  async (bookingIdUpdateJSON) => {
    try {
      const { token } = getAuthData();

      const response = await axios.put(
        `${endpoints.updateBookingIdEndpoint}?bookingId=${bookingIdUpdateJSON.bookingId}`,
        { bookingType: bookingIdUpdateJSON.bookingType },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const deleteBookingId = createAsyncThunk(
  "bookingId/delete",
  async (bookingIdDeleteId) => {

    try {
      const { token } = getAuthData();
      const response = await axios.delete(
        `${endpoints.deleteBookingIdEndpoint}?bookingId=${bookingIdDeleteId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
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
  fetchData: {
    fetchBookingIdData: [],
    bookingIdDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postBookingIdData: [],
    bookingIdDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putBookingIdData: [],
    bookingIdDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteBookingIdData: [],
    bookingIdDataDeleteStatus: statusCodes.IDLE,
  },
};

const bookingIdSlice = createSlice({
  name: "bookingId",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchBookingId.pending, (state) => {
      state.fetchData.bookingIdDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchBookingId.fulfilled, (state, action) => {
      state.fetchData.fetchBookingIdData = action.payload;
      state.fetchData.bookingIdDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchBookingId.rejected, (state, action) => {
      state.fetchData.fetchBookingIdData = action.error.message;
      state.fetchData.bookingIdDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postBookingId.pending, (state) => {
      state.postData.bookingIdDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postBookingId.fulfilled, (state, action) => {
      state.postData.postBookingIdData = action.payload;
      state.postData.bookingIdDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postBookingId.rejected, (state, action) => {
      state.postData.postBookingIdData = action.error.message;
      state.postData.bookingIdDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteBookingId.pending, (state) => {
      state.deleteData.bookingIdDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteBookingId.fulfilled, (state, action) => {
      state.deleteData.deleteBookingIdData = action.payload;
      state.deleteData.bookingIdDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteBookingId.rejected, (state, action) => {
      state.deleteData.deleteBookingIdData = action.error.message;
      state.deleteData.bookingIdDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateBookingId.pending, (state) => {
      state.putData.bookingIdDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateBookingId.fulfilled, (state, action) => {
      state.putData.putBookingIdData = action.payload;
      state.putData.bookingIdDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateBookingId.rejected, (state, action) => {
      state.putData.putBookingIdData = action.error.message;
      state.putData.bookingIdDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default bookingIdSlice.reducer;
