import React, { useState,useEffect } from 'react'
import "./Portfolio.css";

function PortfolioView() {

  const [items, setItems] = useState([
    {
      cover: "https://images.unsplash.com/photo-1763063462165-94125cccf210",
      profile: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
    },
    {
      cover: "https://images.unsplash.com/photo-1763063462165-94125cccf210",
      profile: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
    },
    {
      cover: "https://images.unsplash.com/photo-1763063462165-94125cccf210",
      profile: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
    }
  ]);

  const changeimage = () => {
    const newItem = {
      cover: "https://images.unsplash.com/photo-1763063462165-94125cccf210",
      profile: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
    };

    setItems([...items, newItem]);
  };
  
  return (
    <><div>
     <marquee behavior="" direction=""> <h1>The person who created a portfolio using this webpage that person can see their cover photo and profile photo in the profile tab  and uploaded  video also seen after login !</h1></marquee>
      <div className="container">
        {items.map((item, index) => (
          <div className="coverphoto" key={index}>
            <img src={item.cover} alt="cover" />
            <img className="profile" src={item.profile} alt="profile" />
          </div>
        ))}
      </div>
      </div>
    </>
  );
}

export default PortfolioView;
