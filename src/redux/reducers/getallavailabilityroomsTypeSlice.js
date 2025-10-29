import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";

export const fetchGetallavailabilityroomsType = createAsyncThunk(
  "getallavailabiolityroomsType/put",
  async () => {
    try {
      const {hotelId} = getAuthData();
      const response = await axios.get(
        `${endpoints.getallavailabilityroomsget}?hotelId=${hotelId}`
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  fetchData: {
    fetchGetallavailabiolityroomsTypeData: [],
    getallavailabiolityroomsTypeDataFetchStatus: statusCodes.IDLE,
  },
};

// Slice
const getallavailabilityroomsgetTypeSlice = createSlice({
  name: "getallavailabilityroomsgetType",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchGetallavailabilityroomsType.pending, (state) => {
        state.fetchData.getallavailabiolityroomsTypeDataFetchStatus =
          statusCodes.LOADING;
      })
      .addCase(fetchGetallavailabilityroomsType.fulfilled, (state, action) => {
        state.fetchData.fetchGetallavailabiolityroomsTypeData = action.payload;
        state.fetchData.getallavailabiolityroomsTypeDataFetchStatus =
          statusCodes.SUCCESS;
      })
      .addCase(fetchGetallavailabilityroomsType.rejected, (state, action) => {
        state.fetchData.fetchGetallavailabiolityroomsTypeData = action.payload;
        state.fetchData.getallavailabiolityroomsTypeDataFetchStatus =
          statusCodes.ERROR;
      });
  },
});

export default getallavailabilityroomsgetTypeSlice.reducer;
