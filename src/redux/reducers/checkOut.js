import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";
const userData = JSON.parse(localStorage.getItem("loginData"));
export const fetchcheckOutType = createAsyncThunk(
  "checkOutType/get",
  async () => {
    try {
      //console.log ("inside ", )
      //const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.get(
        //endpoints.checkOutget ,
        endpoints.getCheckoutEndpoint,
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
export const postcheckOutType = createAsyncThunk(
  "checkOutType/post   ",
  async (checkOutPostJSON) => {
    const userData = JSON.parse(localStorage.getItem("loginData"));
    const { hotelId } = getAuthData();
    try {
      const response = await axios.post(
        `${endpoints.postCheckoutEndpoint}?bookingId=${checkOutPostJSON.bookingId}&hotelId=${hotelId}`,
        checkOutPostJSON,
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
export const putcheckOutType = createAsyncThunk(
  "checkOutType/put",
  async (checkOutTypePutJSON) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));

      const response = await axios.put(
        `${endpoints.updateFewFieldsCheckoutEndpoint}?bookingId=HINL00090`,
        {
          guestName: checkOutTypePutJSON.guestName,
          bookingId: checkOutTypePutJSON.bookingId,
          balance: checkOutTypePutJSON.balance,
          companyName: checkOutTypePutJSON.companyName,
          grossAmount: checkOutTypePutJSON.grossAmount,
          presentPaid: checkOutTypePutJSON.presentPaid,
          receiptNo: checkOutTypePutJSON.receiptNo,
          loggedUserName: checkOutTypePutJSON.loggedUserName,
          remainingBalance: checkOutTypePutJSON.remainingBalance,
          date: checkOutTypePutJSON.date,
          time: checkOutTypePutJSON.time,
          previouscheckOut: checkOutTypePutJSON.previouscheckOut,
          previousBalance: checkOutTypePutJSON.balance,
          paymentModes: checkOutTypePutJSON.paymentModes,
        },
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
export const deletecheckOutType = createAsyncThunk(
  "checkOutType/delete ",

  async (checkOutTypeDeleteId) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      //console.log ("...jjj",userData   )

      const response = await axios.delete(
        //`${endpoints.checkOutdelete}?checkOutServiceId=${checkOutTypeDeleteId   }`,
        //`https://hotel.nssorg.com/NSS/checkOutd/deleteBy/${checkOutTypeDeleteId   }`,

        `${endpoints.deleteCheckoutEndpoint}?bookingId=${checkOutTypeDeleteId.bookingId}`,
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
    fetchcheckOutTypeData: [],
    checkOutTypeDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postcheckOutTypeData: [],
    checkOutTypeDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putcheckOutTypeData: [],
    checkOutTypeDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deletecheckOutTypeData: [],
    checkOutTypeDataDeleteStatus: statusCodes.IDLE,
  },
};

const checkOutTypeSlice = createSlice({
  name: "checkOutType",
  initialState,
  reducers: {
    resetCheckOutSlice: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(fetchcheckOutType.pending, (state) => {
      state.fetchData.checkOutTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchcheckOutType.fulfilled, (state, action) => {
      state.fetchData.fetchcheckOutTypeData = action.payload;
      state.fetchData.checkOutTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchcheckOutType.rejected, (state, action) => {
      state.fetchData.fetchcheckOutTypeData = action.error.message;
      state.fetchData.checkOutTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postcheckOutType.pending, (state) => {
      state.postData.checkOutTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postcheckOutType.fulfilled, (state, action) => {
      state.postData.postcheckOutTypeData = action.payload;
      state.postData.checkOutTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postcheckOutType.rejected, (state, action) => {
      state.postData.postcheckOutTypeData = action.error.message;
      state.postData.checkOutTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deletecheckOutType.pending, (state) => {
      state.deleteData.checkOutTypeDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deletecheckOutType.fulfilled, (state, action) => {
      state.deleteData.deletecheckOutTypeData = action.payload;
      state.deleteData.checkOutTypeDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deletecheckOutType.rejected, (state, action) => {
      state.deleteData.deletecheckOutTypeData = action.error.message;
      state.deleteData.checkOutTypeDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(putcheckOutType.pending, (state) => {
      state.putData.checkOutTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(putcheckOutType.fulfilled, (state, action) => {
      state.putData.putcheckOutTypeData = action.payload;
      state.putData.checkOutTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(putcheckOutType.rejected, (state, action) => {
      state.putData.putcheckOutTypeData = action.error.message;
      state.putData.checkOutTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});

export const { resetCheckOutSlice } = checkOutTypeSlice.actions;
export default checkOutTypeSlice.reducer;
