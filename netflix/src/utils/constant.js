export const API_END_POINT = "http://localhost:8000/api/v1/user";

export const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiZWRhMDI5NDk5ZWE0NTEyZjJiY2FjODBjZGI1Yjg5YiIsIm5iZiI6MTc2NTk1MjM4My4wMDEsInN1YiI6IjY5NDI0YjdlNDk5ZjQ4NjViYjMyYThmYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.rNUc0mCnPMN5FylsYzZmkSorE5RZjA2PqBU6cYF1dE8",
  },
};

export const NOW_PLAYING_MOVIE =
  "https://api.themoviedb.org/3/movie/now_playing";

export const Popular_Movies =
  "https://api.themoviedb.org/3/movie/popular";

export const Top_Rated_Movie =
  "https://api.themoviedb.org/3/movie/top_rated";

export const Upcoming_Movie =
  "https://api.themoviedb.org/3/movie/upcoming";

export const TMDB_IMG_URL =
  "https://image.tmdb.org/t/p/w500";

export const SEARCH_MOVIE_URL =
  "https://api.themoviedb.org/3/search/movie?query=";


































/*
// export const API_END_POINT="http://localhost:8000/api/v1/user";

// BACKEND API
export const API_END_POINT = "http://localhost:8000/api/v1/user";

export const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiZWRhMDI5NDk5ZWE0NTEyZjJiY2FjODBjZGI1Yjg5YiIsIm5iZiI6MTc2NTk1MjM4My4wMDEsInN1YiI6IjY5NDI0YjdlNDk5ZjQ4NjViYjMyYThmYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.rNUc0mCnPMN5FylsYzZmkSorE5RZjA2PqBU6cYF1dE8'
  }
}; 
export const NOW_PLAYING_MOVIE="https://api.themoviedb.org/3/movie/now_playing";
export const Popular_Movies="https://api.themoviedb.org/3/movie/popular";
export const Top_Rated_Movie="https://api.themoviedb.org/3/movie/top_rated";
export const Upcoming_Movie ="https://api.themoviedb.org/3/movie/upcoming";
export const TMDB_IMG_URL = "https://image.tmdb.org/t/p/w500";
export const  SEARCH_MOVIE_URL="https://api.themoviedb.org/3/search/movie?query=";





//if SEARCH_MOVIE_URL if not work than try this
// https://api.themoviedb.org/3/search/movie
/*https://image.tmdb.org/t/p/w500";
export const  SEARCH_MOVIE_URL="https://api.themoviedb.org/3/search/movie?query=funnymovies&include_adult=false&language=en-US&page=1
*/