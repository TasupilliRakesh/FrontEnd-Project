// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import axios from "axios";
// import endpoints from "../../components/endpoints/endpoints";
// import statusCodes from "../../utils/statusCodes";

// export const fetchCustomervisithistoryType = createAsyncThunk(
//   "customervisithistoryType/put",
//   async (customervisithistoryTypeUpdateJSON) => {
//     console.log('cusomervisithistory........', customervisithistoryTypeUpdateJSON)
//     try {
//       const userData = JSON.parse(localStorage.getItem("loginData"));
//       // Dynamically build the query string
//       const queryParams = [];

//       if (customervisithistoryTypeUpdateJSON.guestName) {
//         queryParams.push(
//           `guestName=${encodeURIComponent(customervisithistoryTypeUpdateJSON.guestName)}`
//         );
//       }

//       if (customervisithistoryTypeUpdateJSON.phoneNumber) {
//         queryParams.push(
//           `phoneNumber=${encodeURIComponent(customervisithistoryTypeUpdateJSON.phoneNumber)}`
//         );
//       }

//       // if (customervisithistoryTypeUpdateJSON.idProofNumber) {
//       //   queryParams.push(
//       //     `phoneNumber=${encodeURIComponent(customervisithistoryTypeUpdateJSON.idProofNumber)}`
//       //   );
//       // }
//       if (customervisithistoryTypeUpdateJSON.idProofNumber) {
//         queryParams.push(
//           `idProofNumber=${encodeURIComponent(customervisithistoryTypeUpdateJSON.idProofNumber)}`
//         );
//       }

//       const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";

//       const response = await axios.get(
//         `${endpoints.customervisithistoryget}${queryString}`
//       );
//       // const response = await axios.get(
//       //   `${endpoints.customervisithistoryget}?guestName=${customervisithistoryTypeUpdateJSON.guestName} & phoneNumber =${customervisithistoryTypeUpdateJSON.phoneNumber}`
//       // );
//       console.log('customer visit history get data final........', response)
//       return response.data;
//     } catch (e) {
//         console.log("error",e)
//       throw { message: e.response.data };
//     }
//   }
// );

// const initialState = {
//   putData: {
//     fetchCustomervisithistoryTypeData: [],
//     customervisithistoryTypeDataFetchStatus: statusCodes.IDLE,
//   },
// };

// // Slice
// const customervisithistoryTypeSlice = createSlice({
//   name: "customervisithistoryType",
//   initialState,
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchCustomervisithistoryType.pending, (state) => {
//         state.putData.customervisithistoryTypeDataFetchStatus = statusCodes.LOADING;
//       })
//       .addCase(fetchCustomervisithistoryType.fulfilled, (state, action) => {
//         state.putData.fetchCustomervisithistoryTypeData = action.payload;
//         state.putData.customervisithistoryTypeDataFetchStatus = statusCodes.SUCCESS;
//       })
//       .addCase(fetchCustomervisithistoryType.rejected, (state, action) => {
//         state.putData.fetchCustomervisithistoryTypeData = action.error.message;
//         state.putData.customervisithistoryTypeDataFetchStatus = statusCodes.ERROR;
//       });
//   },
// });

// export default customervisithistoryTypeSlice.reducer;

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";

// Async thunk to fetch customer visit history
export const fetchCustomervisithistoryType = createAsyncThunk(
  "customervisithistoryType/fetch",
  async (payload) => {
    try {
      const queryParams = [];

      if (payload.phoneNumber) {
        queryParams.push(
          `phoneNumber=${encodeURIComponent(payload.phoneNumber)}`
        );
      }
      if (payload.guestName) {
        queryParams.push(`guestName=${encodeURIComponent(payload.guestName)}`);
      }

      if (payload.idProofNumber) {
        queryParams.push(
          `idProofNumber=${encodeURIComponent(payload.idProofNumber)}`
        );
      }
      if (payload.countryName) {
        queryParams.push(
          `countryName=${encodeURIComponent(payload.countryName)}`
        );
      }
      if (payload.gstCompanyName) {
        queryParams.push(
          `gstCompanyName=${encodeURIComponent(payload.gstCompanyName)}`
        );
      }
      if (payload.gstCompanyNumber) {
        queryParams.push(
          `gstCompanyNumber=${encodeURIComponent(payload.gstCompanyNumber)}`
        );
      }
      if (payload.roomNumber) {
        queryParams.push(
          `roomNumber=${encodeURIComponent(payload.roomNumber)}`
        );
      }

      const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";
      const response = await axios.get(
        `${endpoints.customervisithistoryget}${queryString}`
      );
      let type = "";
      if (payload.phoneNumber) type = "phone";
      else if (payload.idProofNumber) type = "idProof";
      else if (payload.countryName) type = "country";
      else if (payload.gstCompanyName) type = "gstcompanyname";
      else if (payload.gstCompanyNumber) type = "gstcompanynumber";
      else if (payload.guestName) type = "guestname";
      else if (payload.roomNumber) type = "roomnumber";

      return { data: response.data, type };
      // return { data: response.data, type: payload.phoneNumber ? "phone" : "idProof" : "country" };
    } catch (e) {
      throw { message: e.response?.data || "error" };
    }
  }
);

// Initial state
const initialState = {
  phoneHistoryData: [],
  idProofHistoryData: [],
  countryHistoryData: [],
  gstcompanynameHistoryData: [],
  gstcompanynumberHistoryData: [],
  guestNameHistoryData: [],
  roomNumberHistoryData: [],
  customervisithistoryTypeDataFetchStatus: statusCodes.IDLE,
};

const customervisithistoryTypeSlice = createSlice({
  name: "customervisithistoryType",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchCustomervisithistoryType.pending, (state) => {
        state.customervisithistoryTypeDataFetchStatus = statusCodes.LOADING;
      })
      .addCase(fetchCustomervisithistoryType.fulfilled, (state, action) => {
        const { data, type } = action.payload;
        if (type === "phone") {
          state.phoneHistoryData = data;
        } else if (type === "idProof") {
          state.idProofHistoryData = data;
        } else if (type === "country") {
          state.countryHistoryData = data;
        } else if (type === "gstcompanyname") {
          state.gstcompanynameHistoryData = data;
        } else if (type === "gstcompanynumber") {
          state.gstcompanynumberHistoryData = data;
        } else if (type === "guestname") {
          state.guestNameHistoryData = data;
        } else if (type === "roomnumber") {
          state.roomNumberHistoryData = data;
        }
        state.customervisithistoryTypeDataFetchStatus = statusCodes.SUCCESS;
      })
      .addCase(fetchCustomervisithistoryType.rejected, (state) => {
        state.phoneHistoryData = [];
        state.idProofHistoryData = [];
        state.countryHistoryData = [];
        state.gstcompanynameHistoryData = [];
        state.gstcompanynumberHistoryData = [];
        state.guestNameHistoryData = [];
        state.roomNumberHistoryData = [];
        state.customervisithistoryTypeDataFetchStatus = statusCodes.ERROR;
      });
  },
});

export default customervisithistoryTypeSlice.reducer;
