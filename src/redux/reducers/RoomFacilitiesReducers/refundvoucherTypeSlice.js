import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();

export const fetchRefundvoucherTimeType = createAsyncThunk(
  "refundvoucherType/get",
  async () => {
    try {
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.get(
        `${endpoints.refundvoucherget}/${hotelId}`
      );
      // console.log("the get refund voucher response", response);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const postRefundvoucherType = createAsyncThunk(
  "refundvoucherType/post",
  async (refundvoucherTypePostJSON) => {
    // console.log(".......", refundvoucherTypePostJSON)
    try {
      // const userData = JSON.parse(localStorage.getItem("loginData"));
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.refundvoucherpost}?hotelId=${hotelId}`,
        { refundVoucher: refundvoucherTypePostJSON.refundVouche },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      // console.log("........post",response);
      return response.data;
    } catch (e) {
      // console.log("........error",e);
      throw { message: e.response.data };
    }
  }
);

export const updateRefundvoucherType = createAsyncThunk(
  "refundvoucherType/put",
  async (refundvoucherTypeUpdateJSON) => {
    // console.log("......",receiptnumberTypeUpdateJSON.receiptId);
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.put(
        `${endpoints.refundvoucherupdate}?id=${refundvoucherTypeUpdateJSON.Id}`,
        { refundVoucher: refundvoucherTypeUpdateJSON.refundVoucher },
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      //   console.log("........update",response);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const deleteRefundvoucherType = createAsyncThunk(
  "refundvoucherType/delete",
  async (refundvoucherTypeDeleteId) => {
    // console.log("......",refundvoucherTypeDeleteId);
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.delete(
        `${endpoints.refundvoucherdelete}?id=${refundvoucherTypeDeleteId}`,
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
  fetchData: {
    fetchRefundvoucherTypeData: [],
    refundvoucherTypeDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postRefundvoucherTypeData: [],
    refundvoucherTypeDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putRefundvoucherTypeTypeData: [],
    refundvoucherTypeDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteRefundvoucherTypeData: [],
    refundvoucherTypeDataDeleteStatus: statusCodes.IDLE,
  },
};

const refundvoucherTypeSlice = createSlice({
  name: "refundvoucherType",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchRefundvoucherTimeType.pending, (state) => {
      state.fetchData.refundvoucherTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchRefundvoucherTimeType.fulfilled, (state, action) => {
      state.fetchData.fetchRefundvoucherTypeData = action.payload;
      state.fetchData.refundvoucherTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchRefundvoucherTimeType.rejected, (state, action) => {
      state.fetchData.fetchRefundvoucherTypeData = action.error.message;
      state.fetchData.refundvoucherTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postRefundvoucherType.pending, (state) => {
      state.postData.refundvoucherTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postRefundvoucherType.fulfilled, (state, action) => {
      state.postData.postRefundvoucherTypeData = action.payload;
      state.postData.refundvoucherTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postRefundvoucherType.rejected, (state, action) => {
      state.postData.postRefundvoucherTypeData = action.error.message;
      state.postData.refundvoucherTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteRefundvoucherType.pending, (state) => {
      state.deleteData.refundvoucherTypeDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteRefundvoucherType.fulfilled, (state, action) => {
      state.deleteData.deleteRefundvoucherTypeData = action.payload;
      state.deleteData.refundvoucherTypeDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteRefundvoucherType.rejected, (state, action) => {
      state.deleteData.deleteRefundvoucherTypeData = action.error.message;
      state.deleteData.refundvoucherTypeDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateRefundvoucherType.pending, (state) => {
      state.putData.refundvoucherTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateRefundvoucherType.fulfilled, (state, action) => {
      state.putData.putRefundvoucherTypeTypeData = action.payload;
      state.putData.refundvoucherTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateRefundvoucherType.rejected, (state, action) => {
      state.putData.putRefundvoucherTypeTypeData = action.error.message;
      state.putData.refundvoucherTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default refundvoucherTypeSlice.reducer;
