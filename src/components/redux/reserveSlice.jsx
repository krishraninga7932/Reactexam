import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const url = "http://localhost:3000/reservations";

export const fetchReserve = createAsyncThunk("reserve/fetchReserve", async () => {
  const response = await axios.get(url);
  return response.data;
});
export const addReserve = createAsyncThunk("reserve/addReserve", async (room) => {
  const response = await axios.post(url, room);
  return response.data;
});
export const deleteReserve = createAsyncThunk("reserve/deleteReserve", async (id) => {
  await axios.delete(`${url}/${id}`);
  return id;
});
export const updateReserve = createAsyncThunk(
  "reserve/updateReserve",
  async ({ id, updated }) => {
    const response = await axios.put(`${url}/${id}`, updated);
    return response.data;
  }
);

const reserveSlice = createSlice({
  name: "reserve",
  initialState: {
    list: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchReserve.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchReserve.fulfilled, (state, action) => {
        state.list = action.payload;
      })
      .addCase(fetchReserve.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(addReserve.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(deleteReserve.fulfilled, (state, action) => {
        state.list = state.list.filter((item) => item.id !== action.payload);
      })
      .addCase(updateReserve.fulfilled, (state, action) => {
        const index = state.list.findIndex(
          (item) => item.id === action.payload.id
        );
        if (index !== -1) {
          state.list[index] = action.payload;
        }
      });
  },
});

export default reserveSlice.reducer;
