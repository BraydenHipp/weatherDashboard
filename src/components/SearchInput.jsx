export function SearchInput({ cityRef }) { // With inputRef you're passing an object 
  return (
    <input 
      type="search"
      placeholder="Please enter a city"
      ref={cityRef} // Input ref is sort of like a refrence to an html element
    />
  );
} 