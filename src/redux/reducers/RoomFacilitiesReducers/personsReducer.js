import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import statusCodes from "../../../utils/statusCodes";
import endpoints from "../../../components/endpoints/endpoints";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();
const userData = JSON.parse(localStorage.getItem("loginData"));
export const fetchPersons = createAsyncThunk("person/get", async () => {
  try {
    const userData = getAuthData();
    const { hotelId } = userData;
    const response = await axios.get(`${endpoints.getNoOfPersonsEndpoint}/${hotelId}`);
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});
export const postPersons = createAsyncThunk(
  "person/post",
  async (postnumberpersonjson) => {
    //const
    try {
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.postNoOfPersonsEndpoint}?hotelId=${hotelId}`,
        //endpoints.postpaymentStatusEndpoint
        //personPostJSON
        {
          audults: postnumberpersonjson.personsTypeName,
          child: postnumberpersonjson.personsTypeText,
        },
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

export const deletePersons = createAsyncThunk(
  "person/delete ",
  async (deletenumberpersonjson) => {
    try {
      const response = await axios.delete(
        `${endpoints.deleteNoOfPersonEndpoint}?id=${deletenumberpersonjson}`,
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

export const updatePersons = createAsyncThunk(
  "roomsType/put ",
  async (updatenumberpersonjson) => {
    try {
      const response = await axios.put(
        `${endpoints.updateNoOfPersonEndpoint}?id=${updatenumberpersonjson.id}`,
        {
          audults: updatenumberpersonjson.audults,
          child: updatenumberpersonjson.child,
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
    fetchpersonData: [],
    personDataFetchMode: statusCodes.IDLE,
  },
  postData: {
    postpersonData: [],
    personDataPostMode: statusCodes.IDLE,
  },
  putData: {
    putpersonData: [],
    personDataPutMode: statusCodes.IDLE,
  },
  deleteData: {
    deletepersonData: [],
    personDataDeleteMode: statusCodes.IDLE,
  },
};

const personsSlice = createSlice({
  name: "noofperson",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchPersons.pending, (state) => {
      state.fetchData.personDataFetchMode = statusCodes.LOADING;
    });
    builder.addCase(fetchPersons.fulfilled, (state, action) => {
      state.fetchData.fetchpersonData = action.payload;
      state.fetchData.personDataFetchMode = statusCodes.SUCCESS;
    });
    builder.addCase(fetchPersons.rejected, (state, action) => {
      state.fetchData.fetchpersonData = action.error.message;
      state.fetchData.personDataFetchMode = statusCodes.ERROR;
    });
    builder.addCase(postPersons.pending, (state) => {
      state.postData.personDataPostMode = statusCodes.LOADING;
    });
    builder.addCase(postPersons.fulfilled, (state, action) => {
      state.postData.postpersonData = action.payload;
      state.postData.personDataPostMode = statusCodes.SUCCESS;
    });
    builder.addCase(postPersons.rejected, (state, action) => {
      state.postData.postpersonData = action.error.message;
      state.postData.personDataPostMode = statusCodes.ERROR;
    });
    builder.addCase(deletePersons.pending, (state) => {
      state.deleteData.personDataDeleteMode = statusCodes.LOADING;
    });
    builder.addCase(deletePersons.fulfilled, (state, action) => {
      state.deleteData.deletepersonData = action.payload;
      state.deleteData.personDataDeleteMode = statusCodes.SUCCESS;
    });
    builder.addCase(deletePersons.rejected, (state, action) => {
      state.deleteData.deletepersonData = action.error.message;
      state.deleteData.personDataDeleteMode = statusCodes.ERROR;
    });

    builder.addCase(updatePersons.pending, (state) => {
      state.putData.personDataPutMode = statusCodes.LOADING;
    });
    builder.addCase(updatePersons.fulfilled, (state, action) => {
      state.putData.putpersonData = action.payload;
      state.putData.personDataPutMode = statusCodes.SUCCESS;
    });

    builder.addCase(updatePersons.rejected, (state, action) => {
      state.putData.putpersonData = action.error.message;
      state.putData.personDataPutMode = statusCodes.ERROR;
    });
  },
});
export default personsSlice.reducer;
