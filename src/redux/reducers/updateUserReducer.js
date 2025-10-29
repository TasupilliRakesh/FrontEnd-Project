import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
const userData = JSON.parse(localStorage.getItem("loginData"));

// export const updatereservation   =createAsyncThunk (
//   "updateUser   /put ",

//   async (update   )=>{

//     console .log ("update   ",update  .name   )
//      for (const pair of formData.entries()) {
//       // For files, 'pair [1]' will be a File   object. You can log its properties.
//       if (pair   [1] instanceof File   ){
//         console.log(`${pair[0]}: File (Name: ${pair[1].name}, Size: ${pair[1].size} bytes, Type: ${pair[1].type})`);
//       }else   {
//         console.log (`${pair[0]}: ${pair[1]}`);
//       }
//     }
//     try {
//       const userData   =JSON   .parse (localStorage.getItem("loginData"));
//       const response =await axios.put (

//         `https://hotel.nssorg.com/NSS/users/update?username=${update   .user   } ` ,update   ,
//         {
//           headers: {
//             Authorization: `Bearer ${userData   .token }`,
//           },
//         }
//       );

//       return response.data;
//     } catch (e) {
//       throw { message: e.response.data.message };
//     }
//   }
// );
export const updatereservation = createAsyncThunk(
  "updateUser/put ",
  // The 'payload' argument here will be the object you dispatched: { data: formData, username: user }
  async (payload) => {
    // Renamed 'update' to 'payload' for clarity

    const { data: formDataToSend, username: userForUrl } = payload; // Destructure the payload

    // To see content of formDataToSend inside the thunk, you'd need another loop:
    // for (const pair of formDataToSend.entries()) {
    //   if (pair[1] instanceof File) {
    //     console.log(
    //       `${pair[0]}: File (Name: ${pair[1].name}, Size: ${pair[1].size} bytes, Type: ${pair[1].type})`
    //     );
    //   } else {
    //     console.log(`${pair[0]}: ${pair[1]}`);
    //   }
    // }
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      if (!userData || !userData.token) {
        throw new Error("User data or token not found in localStorage.");
      }

      const response = await axios.put(
        endpoints.adduserupdate,
        //`https://hotel.nssorg.com/NSS/users/update?username=${userForUrl   }`, // Use the destructured username
        //http://localhost:9898/users/update?username   =
        formDataToSend, //This   is your FormData   object
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
            // Axios automatically sets Content-Type: multipart/form-data for FormData
          },
        }
      );

      return response.data;
    } catch (e) {
      // console.error(
      //   "API call failed in updatereservation:",
      //   e.response?.data || e.message || e
      // );
      throw {
        message:
          e.response?.data?.message ||
          "An unknown error occurred during update.",
      };
    }
  }
);

const initialState = {
  putData: {
    updateData: [],
    updateDataPutMode: statusCodes.IDLE,
  },
};
const reservationSlice = createSlice({
  name: "reservation",

  initialState,
  reducers: {
    resetReservationState: (states) => {
      states.putData.putreservationData = [];
      states.putData.reservationDataPutMode = statusCodes.IDLE;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(updatereservation.pending, (states) => {
      states.putData.reservationDataPutMode = statusCodes.LOADING;
    });
    builder.addCase(updatereservation.fulfilled, (states, action) => {
      states.putData.putreservationData = action.payload;

      states.putData.reservationDataPutMode = statusCodes.SUCCESS;
    });
    builder.addCase(updatereservation.rejected, (states, action) => {
      states.putData.putreservationData = action.error.message;
      states.putData.reservationDataPutMode = statusCodes.ERROR;
    });
  },
});
export const { resetReservationState } = reservationSlice.actions;
export default reservationSlice.reducer;
