import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex flex-col gap-2 items-center justify-center mt-[50px]">
      <img
        src="https://www.gstatic.com/youtube/src/web/htdocs/img/monkey.png"
        alt=""
      />
      <div className="flex flex-col gap-1 items-center justify-center">
        <h3>This page isn't available. Sorry about that.</h3>
        <h3>Try searching for something else.</h3>
      </div>
      <img src="" alt="" />
      <Link to="/" className="text-4xl">
        YouTube
      </Link>
    </div>
  );
}

export default NotFound;
