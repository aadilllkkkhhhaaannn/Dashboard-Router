import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <div className="d-flex align-items-center justify-content-center gap-2 vh-100">
        <div>
          <Link to="/dashboard" className="btn btn-outline-dark btn-sm rounded">
            Dashboard
          </Link>
        </div>

        <div>
          <Link to="/report" className="btn btn-outline-dark btn-sm rounded">
            Reports
          </Link>
        </div>

        <div>
          <Link to="/setting" className="btn btn-outline-dark btn-sm rounded">
            Settings
          </Link>
        </div>
      </div>
    </>
  );
};

export default Home;
