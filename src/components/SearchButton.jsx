export function SearchButton( { onSearch } ) { // Here with onsearch you're passing a function
  return (
    <button type="button" onClick={onSearch}>
      Search
    </button>
  )
}