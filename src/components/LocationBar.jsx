export function LocationBar( { geoLoc } ) {
  return (
    <p> { geoLoc[0].name }, { geoLoc[0].state }</p>
  );
}