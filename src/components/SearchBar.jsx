import { SearchButton } from "./SearchButton";
import { SearchInput } from "./SearchInput";
import { StateDropdown } from "./StateDropdown";
import { useRef } from "react";


export function SearchBar( {onSearch} ) {
  // useRef(null) initializes a useRef object with it's current property set to null
  const cityRef = useRef(null);
  const stateRef = useRef(null);
  // When the search button is pressed it calls the handleSearch function
  const handleSearch = () => {

    const result = {
      cityName : cityRef.current.value,
      stateCode : stateRef.current.value
    }
    
    // send the data up to App.jsx
    onSearch(result);
    
  }

  return (
    <div className="search-bar-container">
      <SearchButton onSearch={handleSearch}/>
      <SearchInput cityRef={cityRef}/>
      <StateDropdown stateRef={stateRef}/>
    </div>
  );
}