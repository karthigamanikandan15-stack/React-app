import React from 'react';
import Img from "./assets/vijay.jpg";
import './Home.css';

const Home = () => {
    return (
        <div className="home-container">
            <div className="vijay-card">
                <img
                    src={Img}
                    alt="Actor Vijay"
                    className="vijay-image"
                />
                <div className="vijay-info">
                    <h1>Vijay</h1>
                    <p>
                        Joseph Vijay Chandrasekhar, widely known as Vijay, is one of the most
                        popular actors and playback singers in Tamil cinema. Across a career
                        spanning decades, he has starred in numerous blockbuster films and built
                        a massive fan following for his screen presence, dance, and commercial
                        entertainers.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Home;