import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
const userData = JSON.parse(localStorage.getItem("loginData"));
export const fetchBeforeUser = createAsyncThunk(
  "before  user   / ",
  async (a) => {
    try {
      // console .log ("gone into get",a );
      // const startingDate   =a .startingDate
      // console .log ("startingDate   ",startingDate   )
      // const endingDate   =a .endingDate
      // console .log (`http   s ://hotel.nssorg.com/NSS/checkout/user   History?user   name   =${a } ` )

      const response = await axios.get(
        //`https://hotel.nssorg.com/NSS/checkout/userHistory?username=${a }`,
        endpoints.recentlyLoggedInUser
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
    fetchBeforeUserDetails: [],

    beforeUserDataMode: statusCodes.IDLE,
  },
};
const roomAvailabilitySlice = createSlice({
  name: "roomAvailability   ",
  initialState,

  reducers: {
    resetroomAvailabilityState: (states) => {
      states.fetchData.fetchBeforeUserDetails = [];
      states.fetchData.beforeUserDataMode = statusCodes.IDLE;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(fetchBeforeUser.pending, (state) => {
      state.fetchData.beforeUserDataMode = statusCodes.LOADING;
    });
    builder.addCase(fetchBeforeUser.fulfilled, (state, action) => {
      state.fetchData.fetchBeforeUserDetails = action.payload;
      state.fetchData.beforeUserDataMode = statusCodes.SUCCESS;
    });
    builder.addCase(fetchBeforeUser.rejected, (state, action) => {
      state.fetchData.fetchBeforeUserDetails = action.error.message;
      state.fetchData.beforeUserDataMode = statusCodes.ERROR;
    });
  },
});
export const { resetroomAvailabilityState } = roomAvailabilitySlice.actions;
export default roomAvailabilitySlice.reducer;
