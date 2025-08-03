import React, {useState} from 'react';
import {Routes, Route} from 'react-router-dom';
import MovieCard from './MovieCard';
import MovieDetails from './MovieDetails';
import './App.css'; 


 function App() {
    const [searchTerm, setSearchTerm] = useState('');
    const [movies, setMovies] = useState([]);
    const [error,setError]=useState('');

    const API_KEY= '87b4227f';

    const handleSearchChange =async (e)=>{
        e.preventDefault()
        
        if (!searchTerm.trim()) return;

        try {
            const res= await fetch (`https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}`);
            const data =await res.json();
            console.log(data);
        if (data.Response==='True'){
            setMovies(data.Search);
            setError('');
            }else{
                setMovies([]);
                setError(data.Error||'No results found');
            }
        }catch{
            console.error('Error fetching data from API');
            setError('Failed to fetch data. Please try again alter.');
            }
        }
    

    return (
        <div className="app-container">
        <Routes>
            {/* Main Search Page */}
            <Route 
            path="/"
            element={
                <>
          <h1>Movie Finder App</h1> 
          <form onSubmit={handleSearchChange}>
            <input 
                type="text"
                placeholder="Search for a movie..."
                value={searchTerm}
                onChange={(e)=> setSearchTerm(e.target.value) }
                style={{padding: '0.5rem',width:'300px',marginRight:'0.5rem',fontSize:'1rem'}}
            
            />
                <button type="submit" style={{padding:'0.5rem 1rem'}}>Search</button>
          </form>
           {error && <p className="error-msg">{error}</p>}

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie}/>
        ))}
        </div>
            </>
            }
        />
      
        {/* Movie Details Page */}
      <Route path="/movie/:id" element={<MovieDetails />} />
       </Routes>
    </div>
  );
       
    

}

export default App;