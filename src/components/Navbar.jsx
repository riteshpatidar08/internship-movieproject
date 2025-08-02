import React from 'react';

function Navbar({totalResults}) {
  return (
    <div className="h-16 px-8 flex justify-between items-center rounded-lg bg-emerald-400">
      <div>
        <h1 className="font-bold text-emerald-900 text-xl">🍿OMDB Movies</h1>
      </div>
     

      <div className="font-bold text-emerald-900 text-lg">
        Showing 10 out of {totalResults}
      </div>
    </div>
  );
}

export default Navbar;
