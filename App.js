import './App.css';
import {useState, useEffect} from 'react';
import Navbar from './components/Navbar.js';
import Home from './components/Home.js';
import AboutView from './components/AboutView.js';
import {Routes, Route} from 'react-router-dom';
import SearchView from './components/SearchView.js';
import MovieView from './components/MovieView.js';
import NotFound from './components/NotFound.js';


function App() {

  const [searchResults, setSearchResults] = useState([]);
  const [searchText, setSearchText] = useState('');


  useEffect(() => {
   if(searchText) {
fetch(`http://localhost:5000/api/search?q=${encodeURIComponent(searchText)}`)
  .then(response => response.json())
  .then(data => {
     console.log("✅ Data from API:", data); // ADD THIS
    setSearchResults(data.results || []);
  })
  .catch(error => console.error('Error fetching movies:', error));


    
  }
  }, [searchText]);

      
        

    const handleSearchTextChange = (newText) => {
    setSearchText(newText);
    };
  return (
   <div>
          <Navbar searchText={searchText} setSearchText={setSearchText}/>
    <Routes>
        <Route path="/" element={<Home />} />
      
      <Route path='/about' element={<AboutView/>} />

      <Route path='/search' element={<SearchView keyword={searchText} searchResults={searchResults} />} />
     
      <Route path="/movies/:id" element={<MovieView/>} />

      <Route path="*" element={<NotFound/>} />

      </Routes>
      </div>
        );
}

export default App;
