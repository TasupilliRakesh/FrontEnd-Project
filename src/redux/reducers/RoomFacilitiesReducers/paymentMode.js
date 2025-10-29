import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();

export const fetchpaymentMode = createAsyncThunk("paymentMode/", async () => {
  try {
    const userData = getAuthData();
    const { hotelId } = userData;
    const response = await axios.get(`${endpoints.getPaymentModesEndpoint}/${hotelId}`);
    // console.log("......mode.............",response)
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});
export const postpaymentMode = createAsyncThunk(
  "paymentMode   /post   ",
  async (paymentModePostJSON) => {
    try {
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.addPaymentModesEndpoint}?hotelId=${hotelId}`,
        //endpoints.postpaymentStatusEndpoint
        //paymentModePostJSON
        { name: paymentModePostJSON.paymentsTypeName },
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
export const deletepaymentMode = createAsyncThunk(
  "paymentMode   /delete ",
  async (paymentModeDelete) => {
    try {
      const response = await axios.delete(
        `${endpoints.deletePaymentModesEndpoint}?id=${paymentModeDelete}`,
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
export const updatepaymentsMode = createAsyncThunk(
  "roomsType/put ",
  async (paymentsUpdate) => {
    try {
      const response = await axios.put(
        `${endpoints.updatePaymentModesEndpoint}?id=${paymentsUpdate.id}`,
        { name: paymentsUpdate.paymentsType },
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
    fetchpaymentModeData: [],
    paymentModeDataFetchMode: statusCodes.IDLE,
  },
  postData: {
    postpaymentModeData: [],
    paymentModeDataPostMode: statusCodes.IDLE,
  },
  putData: {
    putpaymentModeData: [],
    paymentModeDataPutMode: statusCodes.IDLE,
  },
  deleteData: {
    deletepaymentModeData: [],
    paymentModeDataDeleteMode: statusCodes.IDLE,
  },
};

const paymentModeSlice = createSlice({
  name: "paymentMode   ",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchpaymentMode.pending, (state) => {
      state.fetchData.paymentModeDataFetchMode = statusCodes.LOADING;
    });
    builder.addCase(fetchpaymentMode.fulfilled, (state, action) => {
      state.fetchData.fetchpaymentModeData = action.payload;
      state.fetchData.paymentModeDataFetchMode = statusCodes.SUCCESS;
    });
    builder.addCase(fetchpaymentMode.rejected, (state, action) => {
      state.fetchData.fetchpaymentModeData = action.error.message;
      state.fetchData.paymentModeDataFetchMode = statusCodes.ERROR;
    });
    builder.addCase(postpaymentMode.pending, (state) => {
      state.postData.paymentModeDataPostMode = statusCodes.LOADING;
    });
    builder.addCase(postpaymentMode.fulfilled, (state, action) => {
      state.postData.postpaymentModeData = action.payload;
      state.postData.paymentModeDataPostMode = statusCodes.SUCCESS;
    });
    builder.addCase(postpaymentMode.rejected, (state, action) => {
      state.postData.postpaymentModeData = action.error.message;
      state.postData.paymentModeDataPostMode = statusCodes.ERROR;
    });
    builder.addCase(deletepaymentMode.pending, (state) => {
      state.postData.paymentModeDataPostMode = statusCodes.LOADING;
    });
    builder.addCase(deletepaymentMode.fulfilled, (state, action) => {
      state.postData.deletepaymentMode = action.payload;
      state.postData.paymentModeDataPostMode = statusCodes.SUCCESS;
    });
    builder.addCase(deletepaymentMode.rejected, (state, action) => {
      state.postData.deletepaymentMode = action.error.message;
      state.postData.paymentModeDataPostMode = statusCodes.ERROR;
    });

    builder.addCase(updatepaymentsMode.pending, (state) => {
      state.putData.paymentModeDataPutMode = statusCodes.LOADING;
    });
    builder.addCase(updatepaymentsMode.fulfilled, (state, action) => {
      state.putData.putpaymentModeData = action.payload;
      state.putData.paymentModeDataPutMode = statusCodes.SUCCESS;
    });

    builder.addCase(updatepaymentsMode.rejected, (state, action) => {
      state.putData.putpaymentModeData = action.error.message;
      state.putData.paymentModeDataPutMode = statusCodes.ERROR;
    });
  },
});
export default paymentModeSlice.reducer;
