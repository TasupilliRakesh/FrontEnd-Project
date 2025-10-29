import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";
const userData = JSON.parse(localStorage.getItem("loginData"));
export const fetchroomAvailability = createAsyncThunk(
  "roomAvailability   / ",
  async () => {
    try {
      const { hotelId } = getAuthData();
      const response = await axios.get(
        // `https://hotel.nssorg.com/NSS/RoomAvailability/getAllRooms`,
        `${endpoints.roomavailableget}/${hotelId}`,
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
export const postroomAvailability = createAsyncThunk(
  "roomAvailability   /post   ",
  async (roomAvailability) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const { hotelId } = getAuthData();
      const response = await axios.post(
        // `https://hotel.nssorg.com/NSS/RoomAvailability/addRoomsForAvailability`,
        `${endpoints.roomavailablepost}?hotelId=${hotelId}`,
        roomAvailability,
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
export const deleteroomAvailability = createAsyncThunk(
  "roomAvailability   /delete ",
  async (roomAvailabilityDelete) => {
    try {
      const response = await axios.delete(
        // `https://hotel.nssorg.com/NSS/RoomAvailability/deleteRoomAvailability?roomNumber=${roomAvailabilityDelete.roomNumber}`,
        `${endpoints.roomavailabledelete}?roomNumber=${roomAvailabilityDelete.roomNumber}`,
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
export const updateroomAvailability = createAsyncThunk(
  "roomAvailabilityType   /put ",

  async (roomAvailability) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.put(
        // `https://hotel.nssorg.com/NSS/RoomAvailability/updateRoomAvailability?roomNumber=${roomAvailability.roomNumber}`,
        `${endpoints.roomavailableupdate}?roomNumber=${roomAvailability.roomNumber}`,

        roomAvailability,
        // {
        //   balance: roomAvailability.balanceAmount,
        //   advanceAmount: roomAvailability.advanceAmount,
        //   reference: roomAvailability.reference,
        //   bookingId: roomAvailability.bookingId,

        //   bookingType: roomAvailability.bookingType,
        //   child: roomAvailability.noOfChilds,
        //   companyName: roomAvailability.companyName,
        //   complementary: roomAvailability.complementary,

        //   grossAmount: roomAvailability.grossAmount,
        //   guestName: roomAvailability.guestName,
        //   noOfNights: roomAvailability.noOfNights,

        //   noOfRooms: roomAvailability.noOfRooms,

        //   noOfPersons: roomAvailability.noOfPersons,

        //   phone: roomAvailability.phoneNumber,

        //   reference: roomAvailability.reference,

        //   remark: roomAvailability.remark,

        //   roomType: roomAvailability.roomType,

        //   roomAvailabilityRoomNos: roomAvailability.roomAvailabilityR,

        //   checkIn: roomAvailability.checkInDate,

        //   paymentModes: roomAvailability.paymentMode,

        //   paymentStatus: roomAvailability.paymentStatus,

        //   checkOut :roomAvailability .checkOutDate   ,
        // },

        //   {

        //   headers :{

        //     Authorization :

        //       `Bearer ${userData.token   }`,

        //   },

        // },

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
    fetchroomAvailabilityData: [],
    roomAvailabilityDataFetchMode: statusCodes.IDLE,
  },
  postData: {
    postroomAvailabilityData: [],
    roomAvailabilityDataPostMode: statusCodes.IDLE,
  },
  putData: {
    putroomAvailabilityData: [],
    roomAvailabilityDataPutMode: statusCodes.IDLE,
  },
  deleteData: {
    deleteroomAvailabilityData: [],
    roomAvailabilityDataDeleteMode: statusCodes.IDLE,
  },
};
const roomAvailabilitySlice = createSlice({
  name: "roomAvailability",
  initialState,
  reducers: {
    resetroomAvailabilityState: (state) => {
      state.fetchData.fetchroomAvailabilityData = [];
      state.fetchData.roomAvailabilityDataFetchMode = statusCodes.IDLE;

      state.postData.postroomAvailabilityData = [];
      state.postData.roomAvailabilityDataPostMode = statusCodes.IDLE;

      state.putData.putroomAvailabilityData = [];
      state.putData.roomAvailabilityDataPutMode = statusCodes.IDLE;

      state.deleteData.deleteroomAvailabilityData = [];
      state.deleteData.roomAvailabilityDataDeleteMode = statusCodes.IDLE;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(fetchroomAvailability.pending, (state) => {
      state.fetchData.roomAvailabilityDataFetchMode = statusCodes.LOADING;
    });
    builder.addCase(fetchroomAvailability.fulfilled, (state, action) => {
      state.fetchData.fetchroomAvailabilityData = action.payload;
      state.fetchData.roomAvailabilityDataFetchMode = statusCodes.SUCCESS;
    });
    builder.addCase(fetchroomAvailability.rejected, (state, action) => {
      state.fetchData.fetchroomAvailabilityData = action.error.message;
      state.fetchData.roomAvailabilityDataFetchMode = statusCodes.ERROR;
    });
    builder.addCase(postroomAvailability.pending, (state) => {
      state.postData.roomAvailabilityDataPostMode = statusCodes.LOADING;
    });
    builder.addCase(postroomAvailability.fulfilled, (state, action) => {
      state.postData.postroomAvailabilityData = action.payload;
      state.postData.roomAvailabilityDataPostMode = statusCodes.SUCCESS;
    });
    builder.addCase(postroomAvailability.rejected, (state, action) => {
      state.postData.postroomAvailabilityData = action.error.message;
      state.postData.roomAvailabilityDataPostMode = statusCodes.ERROR;
    });
    builder.addCase(updateroomAvailability.pending, (state) => {
      state.putData.roomAvailabilityDataPutMode = statusCodes.LOADING;
    });
    builder.addCase(updateroomAvailability.fulfilled, (state, action) => {
      state.putData.putroomAvailabilityData = action.payload;
      state.putData.roomAvailabilityDataPutMode = statusCodes.SUCCESS;
    });

    builder.addCase(updateroomAvailability.rejected, (state, action) => {
      state.putData.putroomAvailabilityData = action.error.message;
      state.putData.roomAvailabilityDataPutMode = statusCodes.ERROR;
    });
    builder.addCase(deleteroomAvailability.pending, (state) => {
      state.deleteData.roomAvailabilityDataDeleteMode = statusCodes.LOADING;
    });
    builder.addCase(deleteroomAvailability.fulfilled, (state, action) => {
      state.deleteData.deleteroomAvailabilityData = action.payload;
      state.deleteData.roomAvailabilityDataDeleteMode = statusCodes.SUCCESS;
    });

    builder.addCase(deleteroomAvailability.rejected, (state, action) => {
      state.deleteData.deleteroomAvailabilityData = action.error.message;
      state.deleteData.roomAvailabilityDataDeleteMode = statusCodes.ERROR;
    });
  },
});
export const { resetroomAvailabilityState } = roomAvailabilitySlice.actions;
export default roomAvailabilitySlice.reducer;
