export function LocationBar( { geoLoc } ) {
  return (
    <div>
    <p className="location-bar-container"> 
      { geoLoc[0].name }, { geoLoc[0].state }
    </p>
    </div>
  );
}