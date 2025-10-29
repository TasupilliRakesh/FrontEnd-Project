import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();
export const fetchpaymentStatus = createAsyncThunk(
  "paymentStatus / ",
  async () => {
    try {
      const userData = getAuthData();
    const { hotelId } = userData;
      const response = await axios.get(
        `${endpoints.getPaymentStatusEndpoint}/${hotelId}`
        //endpoints.getpaymentStatusEndpoint,
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);
export const postpaymentStatus = createAsyncThunk(
  "paymentStatus /post   ",
  async (paymentStatusPostJSON) => {
    //const a =paymentStatusPostJSON  .paymentsTypeName
    try {
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.addPaymentStatusEndpoint}?hotelId=${hotelId}`,
        //endpoints.postpaymentStatusEndpoint
        //a
        { name: paymentStatusPostJSON.paymentsTypeName },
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

export const updatepaymentStatus = createAsyncThunk(
  "paymentStatus/update",
  async (paymentStatusUpdateJSON) => {
    try {
      const response = await axios.put(
        `${endpoints.updatePaymentStatusEndpoint}?id=${paymentStatusUpdateJSON.id}`,
        paymentStatusUpdateJSON,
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
export const deletepaymentStatus = createAsyncThunk(
  "paymentStatus /delete ",
  async (paymentStatusDelete) => {
    try {
      const response = await axios.delete(
        `${endpoints.deletePaymentStatusEndpoint}?id=${paymentStatusDelete}`, //`${endpoints.deletepaymentStatusEndpoint}?paymentTypeId=${paymentStatusDeleteId }`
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
    fetchpaymentStatusData: [],
    paymentStatusDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postpaymentStatusData: [],
    paymentStatusDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putpaymentStatusData: [],
    paymentStatusDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deletepaymentStatusData: [],
    paymentStatusDataDeleteStatus: statusCodes.IDLE,
  },
};

const paymentStatusSlice = createSlice({
  name: "paymentStatus",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchpaymentStatus.pending, (state) => {
      state.fetchData.paymentStatusDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchpaymentStatus.fulfilled, (state, action) => {
      state.fetchData.fetchpaymentStatusData = action.payload;
      state.fetchData.paymentStatusDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchpaymentStatus.rejected, (state, action) => {
      state.fetchData.fetchpaymentStatusData = action.error.message;
      state.fetchData.paymentStatusDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postpaymentStatus.pending, (state) => {
      state.postData.paymentStatusDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postpaymentStatus.fulfilled, (state, action) => {
      state.postData.postpaymentStatusData = action.payload;
      state.postData.paymentStatusDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postpaymentStatus.rejected, (state, action) => {
      state.postData.postpaymentStatusData = action.error.message;
      state.postData.paymentStatusDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(updatepaymentStatus.pending, (state) => {
      state.putData.paymentStatusDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updatepaymentStatus.fulfilled, (state, action) => {
      state.putData.putpaymentStatusData = action.payload;
      state.putData.paymentStatusDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updatepaymentStatus.rejected, (state, action) => {
      state.putData.putpaymentStatusData = action.error.message;
      state.putData.paymentStatusDataPutStatus = statusCodes.ERROR;
    });
    builder.addCase(deletepaymentStatus.pending, (state) => {
      state.deleteData.paymentStatusDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deletepaymentStatus.fulfilled, (state, action) => {
      state.deleteData.deletepaymentStatusData = action.payload;
      state.deleteData.paymentStatusDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deletepaymentStatus.rejected, (state, action) => {
      state.deleteData.deletepaymentStatusData = action.error.message;
      state.deleteData.paymentStatusDataDeleteStatus = statusCodes.ERROR;
    });
  },
});
export default paymentStatusSlice.reducer;

// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import axios from "axios";

// //import endpoints from "../../components/endpoints/endpoints";
// import statusCodes from "../../utils/statusCodes";
// export const fetchRoomsType = createAsyncThunk("roomsType/get", async () => {
//   try {
//     const response = await axios.get (
//         `http://hotel.nssorg.com/NSS/RoomType/saveRoomType`,
//      );
//     console.log("the get response", response);
//     return response.data;
//   } catch (e) {
//     throw { message: e.response.data };
//   }
// });

// export const postRoomsType   =createAsyncThunk (
//   "roomsType/post   ",
//   async (roomsTypePostJSON   )=>{
//     try {
//       const response = await axios.post   (
//         //endpoints.postRoomsTypeEndpoint ,
//         `http://hotel.nssorg.com/NSS/RoomType/saveRoomType`,
//         roomsTypePostJSON
//       );
//       return response.data;
//     } catch (e ){
//       throw { message: e.response.data };
//     }
//   }
// );

// export const deleteRoomsType = createAsyncThunk(
//   "roomsType/delete",
//   async (roomsTypeDeleteId) => {
//     try {
//       const response = await axios.delete (
//         //`${endpoints.deleteRoomsTypeEndpoint}?roomTypeId=${roomsTypeDeleteId}`
//         `http://hotel.nssorg.com/NSS/RoomType/deleteRoomType?roomTypeId=4`,
//       );
//       return response.data   ;
//     } catch (e ){
//       throw { message: e.response.data };
//     }
//   }
// );
// const initialState ={
//   fetchData   :{
//     fetchRoomsTypeData: [],
//     roomsTypeDataFetchStatus: statusCodes.IDLE,
//   },
//   postData: {
//     postRoomsTypeData: [],
//     roomsTypeDataPostStatus: statusCodes.IDLE,
//   },
//   putData: {
//     putRoomsTypeData: [],
//     roomsTypeDataPutStatus: statusCodes.IDLE,
//   },
//   deleteData: {
//     deleteRoomsTypeData: [],
//     roomsTypeDataDeleteStatus: statusCodes.IDLE,
//   },
// };

// const roomsTypeSlice = createSlice({
//   name: "roomsType",
//   initialState,
//   extraReducers: (builder) => {
//     builder.addCase(fetchRoomsType.pending, (state) => {
//       state.fetchData.roomsTypeDataFetchStatus = statusCodes.LOADING;
//     });
//     builder.addCase(fetchRoomsType.fulfilled, (state, action) => {
//       state.fetchData.fetchRoomsTypeData = action.payload;
//       state.fetchData.roomsTypeDataFetchStatus = statusCodes.SUCCESS;
//     });
//     builder.addCase(fetchRoomsType.rejected, (state, action) => {
//       state.fetchData.fetchRoomsTypeData = action.error.message;
//       state.fetchData.roomsTypeDataFetchStatus = statusCodes.ERROR;
//     });
//     builder.addCase(postRoomsType.pending, (state) => {
//       state.postData.roomsTypeDataPostStatus = statusCodes.LOADING;
//     });
//     builder.addCase(postRoomsType.fulfilled, (state, action) => {
//       state.postData.postRoomsTypeData = action.payload;
//       state.postData.roomsTypeDataPostStatus = statusCodes.SUCCESS;
//     });
//     builder.addCase(postRoomsType.rejected, (state, action) => {
//       state.postData.postRoomsTypeData = action.error.message;
//       state.postData.roomsTypeDataPostStatus = statusCodes.ERROR;
//     });
//     builder.addCase(deleteRoomsType.pending, (state) => {
//       state.postData.roomsTypeDataDeleteStatus = statusCodes.LOADING;
//     });
//     builder.addCase(deleteRoomsType.fulfilled, (state, action) => {
//       state.postData.deleteRoomsTypeData = action.payload;
//       state.postData.roomsTypeDataDeleteStatus = statusCodes.SUCCESS;
//     });
//     builder.addCase(deleteRoomsType.rejected, (state, action) => {
//       state.postData.deleteRoomsTypeData = action.error.message;
//       state.postData.roomsTypeDataDeleteStatus = statusCodes.ERROR;
//     });
//   },
// });

// export default roomsTypeSlice.reducer ;
