import axios from "axios";
import { getNowPlayingMovies } from "../redux/movieSlice";
import {useDispatch} from "react-redux";
import { NOW_PLAYING_MOVIE, API_OPTIONS } from "../utils/constant";

 
const useNowPlayingMovies=async()=>{
  const dispatch =useDispatch();
   try{
  const res=await axios.get(NOW_PLAYING_MOVIE,API_OPTIONS);
  
  dispatch(getNowPlayingMovies(res.data.results))
   }
   catch(error){
console.log(error);
   }
}

export default useNowPlayingMovies;