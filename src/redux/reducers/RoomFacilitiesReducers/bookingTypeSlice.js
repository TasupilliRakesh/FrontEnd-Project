import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();

export const fetchBookingType = createAsyncThunk(
  "bookingType/get",
  async () => {
    const { token } = getAuthData();
    const userData = getAuthData();
    const { hotelId } = userData;
    try {
      const response = await axios.get(`${endpoints.getBookingTypeEndpoint}/${hotelId}`);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const postBookingType = createAsyncThunk(
  "bookingType/post",
  async (bookingTypePostJSON) => {
    try {
    const { token } = getAuthData();
    const userData = getAuthData();
    const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.postBookingTypeEndpoint}?hotelId=${hotelId}`,
        bookingTypePostJSON,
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

export const updateBookingType = createAsyncThunk(
  "bookingType/put",
  async (bookingTypeUpdateJSON) => {
    try {
      const { token } = getAuthData();
      const response = await axios.put(
        `${endpoints.updateBookingTypeEndpoint}?bookingTypeId=${bookingTypeUpdateJSON.bookingId}`,
        { bookingType: bookingTypeUpdateJSON.bookingType },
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

export const deleteBookingType = createAsyncThunk(
  "bookingType/delete",
  async (bookingTypeDeleteId) => {
    try {
      const { token } = getAuthData();
      const response = await axios.delete(
        `${endpoints.deleteBookingTypeEndpoint}?bookingTypeId=${bookingTypeDeleteId}`,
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
    fetchBookingTypeData: [],
    bookingTypeDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postBookingTypeData: [],
    bookingTypeDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putBookingTypeData: [],
    bookingTypeDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteBookingTypeData: [],
    bookingTypeDataDeleteStatus: statusCodes.IDLE,
  },
};

const bookingTypeSlice = createSlice({
  name: "bookingType",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchBookingType.pending, (state) => {
      state.fetchData.bookingTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchBookingType.fulfilled, (state, action) => {
      state.fetchData.fetchBookingTypeData = action.payload;
      state.fetchData.bookingTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchBookingType.rejected, (state, action) => {
      state.fetchData.fetchBookingTypeData = action.error.message;
      state.fetchData.bookingTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postBookingType.pending, (state) => {
      state.postData.bookingTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postBookingType.fulfilled, (state, action) => {
      state.postData.postBookingTypeData = action.payload;
      state.postData.bookingTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postBookingType.rejected, (state, action) => {
      state.postData.postBookingTypeData = action.error.message;
      state.postData.bookingTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteBookingType.pending, (state) => {
      state.deleteData.bookingTypeDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteBookingType.fulfilled, (state, action) => {
      state.deleteData.deleteBookingTypeData = action.payload;
      state.deleteData.bookingTypeDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteBookingType.rejected, (state, action) => {
      state.deleteData.deleteBookingTypeData = action.error.message;
      state.deleteData.bookingTypeDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateBookingType.pending, (state) => {
      state.putData.bookingTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateBookingType.fulfilled, (state, action) => {
      state.putData.putBookingTypeData = action.payload;
      state.putData.bookingTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateBookingType.rejected, (state, action) => {
      state.putData.putBookingTypeData = action.error.message;
      state.putData.bookingTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default bookingTypeSlice.reducer;
