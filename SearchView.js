import Hero from "./Hero.js";
import   { Link } from "react-router-dom";


     const MovieCard = ({movie}) => {
          const hasPoster = Boolean(movie && movie.poster_path);
          const posterUrl = hasPoster ? `https://image.tmdb.org/t/p/w500/${movie.poster_path}` : null;
          const detailUrl = `/movies/${movie.id}`;
          return (
               <div className="card" style={{width: '18rem'}}>
                    {hasPoster ? (
                         <img src={posterUrl} className="card-img-top" alt={movie.original_title} />
                    ) : (
                         <div className="card-no-poster">
                              <div className="card-no-poster-inner">Unfortunately, there is no image available</div>
                         </div>
                    )}
                    <div className="card-body">
                         <h5 className="card-title">{movie.original_title}</h5>
                         <Link to={detailUrl} className="btn btn-primary">Show details</Link>
                    </div>
               </div>
          );
     }    
const SearchView   = ({keyword, searchResults}) => {
     const title = `Search Results for "${keyword}"`;

     const hasResults = Array.isArray(searchResults) && searchResults.length > 0;

     return (
          <>
               <Hero text={title} />

               <div className="container mt-3">
                    {hasResults ? (
                         <div className="row">
                              {searchResults.map((object, i) => (
                                   <MovieCard movie={object} key={i} />
                              ))}
                         </div>
                    ) : (
                         <div className="row">
                              <div className="col-12 no-search-results">
                                   there are no results on that name, please enter another title or movie
                              </div>
                         </div>
                    )}
               </div>
          </>
     );
};  

export default SearchView;
