import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
const userData = JSON.parse(localStorage.getItem("loginData"));

export const fetchreservation = createAsyncThunk("reservation / ", async () => {
  try {
    const response = await axios.get(endpoints.getAllReservations, {
      headers: {
        Authorization: `Bearer ${userData.token}`,
      },
    });
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});
// export const postreservation   =createAsyncThunk (
//   "reservation   /post   ",
//   async (reservation) => {
//     try {
//       console.log("Reservation Reducer 1 ", reservation )
//       const response = await axios.post(`https://hotel.nssorg.com/NSS/api/Reservation/addReservation`
//         ,
//         {
//           balance: reservation.balance, advanceAmount: reservation.advanceAmount, reference: reservation.reference, bookingId: reservation.bookingId,
//           bookingType: reservation.bookingType, child: reservation.child, companyName: reservation.companyName, complementary: reservation.complementary,

//           grossAmount: reservation.grossAmount, guestName: reservation.guestName, noOfNights: reservation.noOfNights,
//           noOfRooms: reservation.noOfRooms,
//           noOfPersons: reservation.noOfPersons,
//           phone: reservation.phone,
//           reference: reservation.reference,
//           remark: reservation.remark,
//           roomType: reservation.roomType,
//           reservationRoomNumber: reservation.reservationR ,
//         },{
//         headers: {
//           Authorization:
//             `Bearer ${userData.token}`,
//         },
//       }
//       );
//       console.log("Reservation Reducer ", reservation )
//       return response.data;
//     } catch (e) {
//       console.log("catch ", e)
//       throw { message: e.response.data };
//     }
//   }
// );

export const noShow = createAsyncThunk(
  "noShow/post",
  async (reservation) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const getLocalDateTimeWithSeconds = () => {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  const localISOTime = new Date(now - offset).toISOString().slice(0, 19);
  return localISOTime;
};

      const response = await axios.put(
        `${endpoints.noShowEndpoint}?bookingId=${reservation.bookingId}&checkOutDate=${getLocalDateTimeWithSeconds()}`,
        {
          balance: reservation.balance,
          advanceAmount: reservation.advanceAmount,
          reference: reservation.reference,
          bookingId: reservation.bookingId,
          bookingType: reservation.bookingType,
          child: reservation.child,
          companyName: reservation.companyName,
          complementary: reservation.complementary,
          grossAmount: reservation.grossAmount,
          guestName: reservation.guestName,
          noOfNights: reservation.noOfNights,
          noOfRooms: reservation.noOfRooms,
          noOfPersons: reservation.noOfPersons,
          phone: reservation.phone,
          remark: reservation.remark,
          roomType: reservation.roomType,
          reservationRoomNumber: reservation.reservationR,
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
const initialState = {
  fetchData: {
    fetchreservationData: [],
    reservationDataFetchMode: statusCodes.IDLE,
  },

  putData: {
    putreservationData: [],
    reservationDataPutMode: statusCodes.IDLE,
  },
  noShowUpdationStatus: statusCodes.IDLE,
};
const reservationSlice = createSlice({
  name: "reservation   ",
  initialState,
  reducers: {
    resetNoShowSlice: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(fetchreservation.pending, (state) => {
      state.fetchData.reservationDataFetchMode = statusCodes.LOADING;
    });
    builder.addCase(fetchreservation.fulfilled, (state, action) => {
      state.fetchData.fetchreservationData = action.payload;
      state.fetchData.reservationDataFetchMode = statusCodes.SUCCESS;
    });
    builder.addCase(fetchreservation.rejected, (state, action) => {
      state.fetchData.fetchreservationData = action.error.message;
      state.fetchData.reservationDataFetchMode = statusCodes.ERROR;
    });
    // builder.addCase(postreservation.pending, (state) => {
    //   state.postData.reservationDataPostMode = statusCodes.LOADING;
    // });
    // builder.addCase(postreservation.fulfilled, (state, action) => {
    //   state.postData.postreservationData = action.payload;
    //   state.postData.reservationDataPostMode = statusCodes.SUCCESS;
    // });
    // builder.addCase(postreservation.rejected, (state, action) => {
    //   state.postData.postreservationData = action.error.message;
    //   state.postData.reservationDataPostMode = statusCodes.ERROR;
    // });
    builder.addCase(noShow.pending, (state) => {
      state.noShowUpdationStatus = statusCodes.LOADING;
    });
    builder.addCase(noShow.fulfilled, (state) => {
      state.noShowUpdationStatus = statusCodes.SUCCESS;
    });

    builder.addCase(noShow.rejected, (state) => {
      state.noShowUpdationStatus = statusCodes.ERROR;
    });
    // builder.addCase(deletereservation.pending, (state) => {
    //   state.postData.reservationDataPostMode = statusCodes.LOADING;
    // });
    // builder.addCase(deletereservation.fulfilled, (state, action) => {
    //   state.postData.deletereservation = action.payload;
    //   state.postData.reservationDataPostMode = statusCodes.SUCCESS;
    // });
    // builder.addCase(deletereservation.rejected, (state, action) => {
    //   state.postData.deletereservation = action.error.message ;
    //   state.postData.reservationDataPostMode = statusCodes.ERROR;
    // });
  },
});
export const { resetNoShowSlice } = reservationSlice.actions;
export default reservationSlice.reducer;
