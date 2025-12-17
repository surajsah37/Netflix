import React from "react";
import { IoIosArrowDropdown } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_END_POINT } from "../utils/constant";
import { setUser } from "../redux/userSlice";
import { setToggle } from "../redux/movieSlice"; // ✅ MISSING IMPORT (FIX)
import toast from "react-hot-toast";

const Header = () => {
  const user = useSelector((store) => store.app.user);
  const toggle = useSelector((store) => store.movie.toggle);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${API_END_POINT}/logout`, {
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success(res.data.message);
      }

      dispatch(setUser(null));
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Logout failed");
    }
  };

  const toggleHandler = () => {
    dispatch(setToggle()); // ✅ Redux correct usage
  };

  return (
    <div className="absolute z-10 flex w-[100vw] items-center justify-between bg-gradient-to-b from-black p-6">
      <img
        className="w-56"
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/2560px-Netflix_2015_logo.svg.png"
        alt="Netflix-logo"
      />

      {user && (
        <div className="flex items-center">
          <IoIosArrowDropdown size="24px" color="white" />

          <h1 className="ml-2 text-lg font-medium text-white">
            {user.fullName}
          </h1>

          <div className="ml-4">
            <button
              onClick={logoutHandler}
              className="rounded bg-red-800 px-4 py-2 text-white"
            >
              LOGOUT
            </button>

            <button
              onClick={toggleHandler}
              className="ml-2 rounded bg-red-800 px-4 py-2 text-white"
            >
              {toggle ? "Home" : "Search Movie"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
