import React, {useEffect, useState}  from "react";
import {useParams,Link} from "react-router-dom";

function MovieDetails(){
    const {id} = useParams();
    const [movie, setMovie]=useState(null);
    const [error, setError]=useState('');
    const API_KEY='87b4227f';

    useEffect(()=>{
        async function fetchMovie(){
            try{
                const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`);
                const data= await res.json();
                if (data.Response==='True'){
                    setMovie(data);
                }else{
                    setError(data.Error||'Movie not found');
                    
                }
            }catch{
                setError('Failed to fetch movie details.');
            }
        };
    fetchMovie();
    },[id]);

    if (error) return <p className="error-msg">{error}</p>;
    if (!movie) return <p>Loading...</p>;

    return(
        <div style={{padding: '2rem', maxWidth: '700px', margin: 'auto'}}>
            <Link to="/" style={{textDecoration:'none', color:'#007bff'}}>&larr; Back to Search</Link>
            <h2>{movie.Title} ({movie.Year})</h2>
            <img 
            src={movie.Poster !== 'N/A' ? movie.Poster:'https://via.placeholder.com/200x300?text=No+Image'}
            alt={movie.Title}
            style={{width: '200px', marginBottom:'1rem'}}
            />
            <p><strong>Genre:</strong> {movie.Genre}</p>
            <p><strong>Director:</strong> {movie.Director}</p>
            <p><strong>Actors:</strong> {movie.Actors}</p>
            <p><strong>Runtime:</strong> {movie.Runtime}</p>
            <p><strong>IMDB Rating:</strong> ⭐ {movie.imdbRating}</p>
            <p><strong>Plot:</strong> {movie.Plot}</p>


        </div>
    )
}
export default MovieDetails;