import { useEffect } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import { Popular_Movies, API_OPTIONS } from "../utils/constant";

import { getPopularMovie } from "../redux/movieSlice";

const usePopularMovies = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchPopularMovies = async () => {
      try {
        const res = await axios.get(Popular_Movies,  API_OPTIONS);
        dispatch(getPopularMovie(res.data.results));
      } catch (error) {
        console.error("Popular movies error:", error);
      }
    };

    fetchPopularMovies();
  }, [dispatch]);
};

export default usePopularMovies;
