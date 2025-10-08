import React from "react";
import { FiLogOut, FiCoffee } from "react-icons/fi";
import banner from "../../assets/banner.png";
import { useDispatch } from "react-redux";
import auth from "../../auth";
import { useNavigate } from "react-router-dom";
const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  function handleLogout() {
    auth.logOut(dispatch).then(()=>{
      navigate("/login")
    })
  }
  return (
    <>
      <div className="bg-[#212121] fixed top-0 w-full">
        {/* header */}
        <div className="max-w-[1320px] flex flex-wrap justify-between items-center mx-auto p-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3">
              <FiCoffee className="text-white text-2xl" />
              <h2 className="text-white text-[20px] md:text-[28px] font-bold leading-tight">
                Hotel Seaview
              </h2>
            </div>
          </div>

          {/* logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-lg bg-white hover:bg-white/80 text-[#212121] font-medium transition cursor-pointer text-sm md:text-base"
          >
            <FiLogOut className="text-lg" />
            Logout
          </button>
        </div>
      </div>
      {/* banner */}
      <div className="bg-[#121212]">
        <img src={banner} alt="banner" className="w-full h-lvh object-cover" />
      </div>
    </>
  );
};

export default Header;
