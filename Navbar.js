import { useState } from "react";
import {useNavigate, Link } from "react-router-dom";

const Navbar = ({searchText, setSearchText}) => {
  const navigate = useNavigate();
  const [localSearch, setLocalSearch] = useState(searchText || "");

  // update local input state AND trigger shared search + navigate on typing
  const updateLocalSearch = (e) => {
    const value = e.target.value;
    setLocalSearch(value);
    // also update shared search state so SearchView reflects typing
    setSearchText(value);
    // navigate to search results as user types
    navigate('/search');
  };

  // perform search only when user clicks the Search button
  const handleSearchClick = () => {
    setSearchText(localSearch);
    navigate('/search');
  };
  
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <Link className="navbar-brand" to="/">Movie Browser</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/about">About</Link>
        </li>
        
        
      </ul>
      <form className="d-flex" role="search" onSubmit={(e) => e.preventDefault()}>
        <input
          className="form-control me-2"
          type="search"
          placeholder="Search"
          aria-label="Search"
          value={localSearch}
          onChange={updateLocalSearch}
        />
        <button className="btn btn-outline-success" type="button" onClick={handleSearchClick}>Search</button>
      </form>
    </div>
  </div>
</nav>
    
  );
}

export default Navbar;
