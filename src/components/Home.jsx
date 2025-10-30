import React from 'react';
import { Navigate } from 'react-router';

const Home = () => {
    return (
        <div>
            <Navigate to={"/comments"} replace/>
        </div>
    );
};

export default Home;