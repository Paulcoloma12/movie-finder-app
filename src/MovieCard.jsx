import React from 'react';
import {Link} from 'react-router-dom';


function MovieCard({movie}){
    return(
        <Link to={`/movie/${movie.imdbID}`}style={{textDecoration:'none',color:'inherit'}}>
        <div className="movie-card" >
                <img
                    src={movie.Poster !== 'N/A' ? movie.Poster :'https://via.placeholder.com/200x300?text=No+Image'} 
                    alt={movie.Title}
                    
                />
                <h3>{movie.Title}</h3>
                <p>📅 {movie.Year}</p>

        </div>
        </Link>
    );
}
export default MovieCard;
