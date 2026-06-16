import React from "react";

function Card({username = " HC " , post="Not assigned Yet"}) {
  return (
    <div className="flex gap-2">
        <div>
      <img
        src="https://wallpapers.com/images/featured/nature-2ygv7ssy2k0lxlzu.jpg"
        alt=""
      />
      </div>
      <div className="p-3">
        <h1 className="text-sm bg-emerald-400 rounded">Card for photos</h1>
        <p>
          {/* {username || "Prashant"}   but this is not scalable  */}

          {username}

            <br />

          {post}
          
        </p>
      </div>
    </div>
  );
}

export default Card;
