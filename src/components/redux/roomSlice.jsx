import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const url = "http://localhost:3000/rooms";

export const fetchRooms = createAsyncThunk("rooms/fetchRooms", async () => {
  const response = await axios.get(url);
  return response.data;
});
const addRooms = createAsyncThunk("rooms/addRooms", async (room) => {
  const response = await axios.post(url, room);
  return response.data;
});
const deleteRooms = createAsyncThunk("rooms/delteRooms", async (id) => {
  await axios.delete(`url/${id}`);
  return response.id;
});
const updateRooms = createAsyncThunk(
  "rooms/updateRooms",
  async ({ id, updated }) => {
    const response = await axios.put(`url/${id}`, updated);
    return response.data;
  }
);

const roomSlice = createSlice({
  name: "rooms",
  initialState: {
    list: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRooms.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchRooms.fulfilled, (state, action) => {
        state.list = action.payload;
      })
      .addCase(fetchRooms.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(addRooms.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(deleteRooms.fulfilled, (state, action) => {
        state.list = state.list.filter((item) => item.id !== action.payload);
      })
      .addCase(updateRooms.fulfilled, (state, action) => {
        const index = state.list.findIndex(
          (item) => item.id === action.payload.id
        );
        if (index !== -1) {
          state.list[index] = action.payload;
        }
      });
  },
});

export default roomSlice.reducer;
