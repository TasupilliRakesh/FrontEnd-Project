import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";

const initialState = {
  fetchData: {
    assignRoleFetchData: "",
    assignRoleFetchStatus: "",
    assignRoleFetchError: "",
  },
  postData: {
    assignRolePostData: "",
    assignRolePostStatus: "",
    assignRolePostError: "",
  },
  putData: {
    assignRolePutData: "",
    assignRolePutStatus: "",
    assignRolePutError: "",
  },
  deleteData: {
    assignRoleDeleteData: "",
    assignRoleDeleteStatus: "",
    assignRoleDeleteError: "",
  },
};

export const getRoleData = createAsyncThunk("assignRole/get", async () => {
  try {
    const { token, hotelId } = getAuthData();
    const response = await axios.get(
      `${endpoints.getRolesEndpoint}?hotelId=${hotelId}`,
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
});

export const postRoleData = createAsyncThunk(
  "assignRole/post",
  async (assignRolePostJSON) => {
    try {
      const { token, hotelId } = getAuthData();
      const response = await axios.post(
        `${endpoints.postRolesEndpoint}?hotelId=${hotelId}`,
        assignRolePostJSON,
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

export const putRoleData = createAsyncThunk(
  "assignRole/update",
  async (updateJSON) => {
    try {
      const response = axios.put(
        `${endpoints.updateRolesEndpoint}/${updateJSON.id}`,
        updateJSON
      );
      return response.data;
    } catch (e) {
      return { message: e.response.data };
    }
  }
);

export const deleteRoleData = createAsyncThunk(
  "assignRole/delete",
  async (id) => {
    try {
      const response = axios.delete(`${endpoints.deleteRolesEndpoint}/${id}`);
      return response.data;
    } catch (e) {
      return { message: e.response.message };
    }
  }
);

const assignRoleSlice = createSlice({
  name: "assignRole",
  initialState,
  reducers: {
    resetAssignRoleReducer: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(getRoleData.pending, (state) => {
      state.fetchData.assignRoleFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(getRoleData.fulfilled, (state, action) => {
      state.fetchData.assignRoleFetchData = action.payload;
      state.fetchData.assignRoleFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(getRoleData.rejected, (state, action) => {
      state.fetchData.assignRoleFetchError = action.error;
      state.fetchData.assignRoleFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postRoleData.pending, (state) => {
      state.postData.assignRolePostStatus = statusCodes.LOADING;
    });
    builder.addCase(postRoleData.fulfilled, (state, action) => {
      state.postData.assignRolePostData = action.payload;
      state.postData.assignRolePostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postRoleData.rejected, (state, action) => {
      state.postData.assignRolePostError = action.error;
      state.postData.assignRolePostStatus = statusCodes.ERROR;
    });

    builder.addCase(putRoleData.pending, (state) => {
      state.putData.assignRolePutStatus = statusCodes.LOADING;
    });
    builder.addCase(putRoleData.fulfilled, (state, action) => {
      state.putData.assignRolePutData = action.payload;
      state.putData.assignRolePutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(putRoleData.rejected, (state, action) => {
      state.putData.assignRolePutError = action.error;
      state.putData.assignRolePutStatus = statusCodes.ERROR;
    });

    builder.addCase(deleteRoleData.pending, (state) => {
      state.deleteData.assignRoleDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteRoleData.fulfilled, (state, action) => {
      state.deleteData.assignRoleDeleteData = action.payload;
      state.deleteData.assignRoleDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteRoleData.rejected, (state, action) => {
      state.deleteData.assignRoleDeleteError = action.error;
      state.deleteData.assignRoleDeleteStatus = statusCodes.ERROR;
    });
  },
});
export const { resetAssignRoleReducer } = assignRoleSlice.actions;
export default assignRoleSlice.reducer;
