import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

//import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import endpoints from "../../components/endpoints/endpoints";
export const fetchUserHistory = createAsyncThunk(
  "roomAvailability/",
  async (a) => {
    try {
      // console .log ("gone into get",a );
      // const startingDate   =a .startingDate
      // console .log ("startingDate   ",startingDate   )
      // const endingDate   =a .endingDate
      // console .log (`http   s ://hotel.nssorg.com/NSS/checkout/user   History?user   name   =${a } ` )

      const response = await axios.get(
        //`https://hotel.nssorg.com/NSS/checkout/userHistory?username=${a }`,
        `${endpoints.userHistoryEndpoint}?email=${a}`
        //sai@gmail.com
        //`https://hotel.nssorg.com/NSS/users/recently-loggedout`,
        //,{
        //   headers: {
        //     Authorization: `Bearer ${userData.token}`,
        //   },
        // }
      );

      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

// export const fetchReservationRecieptsSummary =createAsyncThunk ("roomAvailability   / ",async (a )=>{
//   try {
//     const response = await axios.get (
//         ``,
//       //,{
//       //   headers: {
//       //     Authorization: `Bearer ${userData.token}`,
//       //   },
//       // }
//     );
//     console.log("came out of  get response", response .data   );
//     return response .data   ;
//   }catch (e ){
//     console.log("inside catchs ", e );
//     throw { message: e.response.data };
//   }

// });
const initialState = {
  fetchData: {
    fetchUserHistoryData: [],
    roomAvailabilityDataFetchMode: statusCodes.IDLE,
  },
};
const roomAvailabilitySlice = createSlice({
  name: "roomAvailability   ",
  initialState,
  reducers: {
    resetroomAvailabilityState: (states) => {
      states.fetchData.fetchUserHistoryData = [];
      states.fetchData.roomAvailabilityDataFetchMode = statusCodes.IDLE;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(fetchUserHistory.pending, (state) => {
      state.fetchData.roomAvailabilityDataFetchMode = statusCodes.LOADING;
    });
    builder.addCase(fetchUserHistory.fulfilled, (state, action) => {
      state.fetchData.fetchUserHistoryData = action.payload;
      state.fetchData.roomAvailabilityDataFetchMode = statusCodes.SUCCESS;
    });
    builder.addCase(fetchUserHistory.rejected, (state, action) => {
      state.fetchData.fetchUserHistoryData = action.error.message;
      state.fetchData.roomAvailabilityDataFetchMode = statusCodes.ERROR;
    });
  },
});
export const { resetroomAvailabilityState } = roomAvailabilitySlice.actions;
export default roomAvailabilitySlice.reducer;
