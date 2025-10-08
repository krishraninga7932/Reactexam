import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRooms } from "../redux/roomSlice";
import {
  fetchReserve,
  addReserve,
  deleteReserve,
  updateReserve,
} from "../redux/reserveSlice";
import { FiCheckCircle, FiX } from "react-icons/fi";

const Rooms = () => {
  const dispatch = useDispatch();
  const { list: rooms } = useSelector((state) => state.rooms);
  const {
    list: reserve,
    status,
    error,
  } = useSelector((state) => state.reserve);
  const [ShowForm, setShowForm] = useState(false);
  const [roomId, setRoomId] = useState("");
  const [roomName, setRoomName] = useState("");
  const [roomCheckIn, setCheckIn] = useState("");
  const [roomCheckOut, setCheckOut] = useState("");
  const [edit, setEdit] = useState(null);

  // filter/sort
  const [filterFeature, setFilterFeature] = useState("");
  const [filterAvailability, setFilterAvailability] = useState("");
  const [sortType, setSortType] = useState("");

  const allFeatures = Array.from(
    new Set(rooms.flatMap((room) => room.features || []))
  );

  const filteredRooms = rooms
    .filter((room) =>
      filterFeature
        ? room.features.some((f) =>
            f.toLowerCase().includes(filterFeature.toLowerCase())
          )
        : true
    )
    .filter((room) =>
      filterAvailability
        ? filterAvailability === "available"
          ? room.available
          : !room.available
        : true
    )
    .sort((a, b) => {
      if (sortType === "type") return a.type.localeCompare(b.type);
      if (sortType === "priceLowHigh") return a.price - b.price;
      if (sortType === "priceHighLow") return b.price - a.price;
      if (sortType === "availability")
        return a.available === b.available ? 0 : a.available ? -1 : 1;
      return 0;
    });

  useEffect(() => {
    dispatch(fetchRooms());
    dispatch(fetchReserve());
  }, [dispatch]);

  function handleFormSubmit(e) {
    e.preventDefault();
    const newReserve = {
      roomId: Number(roomId),
      guestName: roomName,
      checkIn: roomCheckIn,
      checkOut: roomCheckOut,
    };
    if (edit) {
      dispatch(updateReserve({ id: edit, updated: newReserve }));
    } else {
      dispatch(addReserve(newReserve));
    }

    setRoomId("");
    setRoomName("");
    setCheckIn("");
    setCheckOut("");
    setShowForm(false);
  }

  function handleDelete(id) {
    dispatch(deleteReserve(id));
  }
  function handleEdit(res) {
    setRoomId(res.roomId);
    setRoomName(res.guestName);
    setCheckIn(res.checkIn);
    setCheckOut(res.checkOut);
    setShowForm(true);
    setEdit(res.id);
  }

  return (
    <div className="max-w-[1320px] mx-auto p-[15px] mt-[100px]">
      <h1 className="text-[30px] font-semibold mb-[25px]">Rooms Available</h1>
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
        {/* Filter by Feature */}
        <select
          value={filterFeature}
          onChange={(e) => setFilterFeature(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 w-full md:w-[32%] focus:ring-2 focus:ring-amber-500"
        >
          <option value="">All Features</option>
          {allFeatures.map((feature, idx) => (
            <option key={idx} value={feature}>
              {feature}
            </option>
          ))}
        </select>

        {/* Filter by Availability */}
        <select
          value={filterAvailability}
          onChange={(e) => setFilterAvailability(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 w-full md:w-[32%] focus:ring-2 focus:ring-amber-500"
        >
          <option value="">All Rooms</option>
          <option value="available">Available</option>
          <option value="unavailable">Unavailable</option>
        </select>

        {/* Sort */}
        <select
          value={sortType}
          onChange={(e) => setSortType(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 w-full md:w-[32%] focus:ring-2 focus:ring-amber-500"
        >
          <option value="">Sort By</option>
          <option value="type">Room Type (A–Z)</option>
          <option value="priceLowHigh">Price: Low to High</option>
          <option value="priceHighLow">Price: High to Low</option>
          <option value="availability">Availability</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRooms.map((room, index) => (
          <div
            key={index}
            className="shadow-[#121212] shadow-lg rounded-2xl p-6 flex flex-col h-full"
          >
            <div>
              <img
                src={room.image}
                alt="room image"
                className="w-full h-[200px] object-cover rounded-2xl"
              />
            </div>

            <div className="flex items-center justify-between mt-4 text-[18px] font-medium">
              <p>
                {room.roomNumber} | {room.type}
              </p>
              <p className="text-amber-500 text-[20px]">${room.price}</p>
            </div>

            <ul className="flex flex-col mt-5 gap-3 flex-1">
              {room.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-2">
                  <FiCheckCircle className="text-green-500 w-4 h-4" />
                  {feature}
                </li>
              ))}
            </ul>

            <button
              onClick={() => setShowForm(true)}
              className="bg-amber-500 cursor-pointer text-white w-full py-2 mt-4 rounded-lg hover:bg-amber-600 transition"
            >
              Reservation
            </button>
          </div>
        ))}
      </div>

      {/* form */}
      {ShowForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[80vh] overflow-auto p-6 md:p-10 relative">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-3 right-3 cursor-pointer text-gray-500 hover:text-gray-800"
            >
              <FiX className="w-6 h-6" />
            </button>
            <h2 className="text-xl md:text-2xl font-bold text-amber-500 mb-4">
              Reserve Your Room
            </h2>
            <form className="grid gap-4" onSubmit={handleFormSubmit}>
              {/* room id */}
              <div>
                <label className="block text-gray-700 mb-1 font-medium">
                  Enter Room id:
                </label>
                <input
                  type="number"
                  value={roomId}
                  onChange={(e) => setRoomId(e.target.value)}
                  required
                  className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-amber-500"
                />
              </div>
              {/* name */}
              <div>
                <label className="block text-gray-700 mb-1 font-medium">
                  Enter Guest Name
                </label>
                <input
                  type="text"
                  value={roomName}
                  onChange={(e) => setRoomName(e.target.value)}
                  required
                  className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-amber-500"
                />
              </div>

              {/*checkin Date */}
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  CheckIn Date
                </label>
                <input
                  type="Date"
                  value={roomCheckIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  required
                  className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-amber-500"
                />
              </div>
              {/*checkout Date */}
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  CheckOut Date
                </label>
                <input
                  type="Date"
                  value={roomCheckOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  required
                  className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <button
                type="submit"
                className="bg-amber-500 cursor-pointer text-white rounded-xl py-3 mt-4 hover:bg-amber-700"
              >
                Save Event
              </button>
            </form>
          </div>
        </div>
      )}

      {/* reserved */}
      <h1 className="text-[30px] font-semibold mt-[150px] mb-[25px]">
        Reserved Rooms
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {reserve.map((res, index) => (
          <div
            key={index}
            className="shadow-[#121212] shadow-lg rounded-2xl p-6 flex flex-col h-full"
          >
            <div className="flex items-center justify-between mt-4 text-[18px] font-medium">
              <p>Room Number: {res.roomId}</p>
            </div>
            <div className="mt-4 text-[18px] font-medium flex flex-col gap-3">
              <p>Room Number: {res.guestName}</p>
              <p>Room Number: {res.checkIn}</p>
              <p>Room Number: {res.checkOut}</p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <button
                onClick={() => handleEdit(res)}
                className="bg-amber-500 cursor-pointer text-white w-full py-2 mt-4 rounded-lg hover:bg-amber-600 transition"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(res.id)}
                className="bg-red-500 cursor-pointer text-white w-full py-2 mt-4 rounded-lg hover:bg-red-700 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Rooms;
