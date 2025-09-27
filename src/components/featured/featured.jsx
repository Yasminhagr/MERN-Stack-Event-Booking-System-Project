import "./featured.css"

const Featured = () => {
  return (
    <div className="featured">
      <div className="featuredItem">
        <img
          src="https://www.tampere-talo.fi/wp-content/uploads/2024/08/Kirjafestarit-7926-1300x731.jpg"
          alt=""
          className="featuredImg"
        />
        {/* <div className="featuredTitles">
          <h1>Book Event</h1>
          
        </div> */}
         <span className="fpName">Book Event</span>
        <span className="fpCity">Cairo</span>
        <span className="fpPrice">Starting from $12</span>
        <div className="fpRating">
          <button>Book Now</button>
          <span>Excellent</span>
        </div>
      </div>
      
      <div className="featuredItem">
        <img
          src="https://encgt.ma/wp-content/uploads/2020/06/event-img-1.jpg"
          alt=""
          className="featuredImg"
        />
        {/* <div className="featuredTitles">
          <h1>Sports Event</h1>
          
        </div> */}
         <span className="fpName">Sports Event</span>
        <span className="fpCity">Alex</span>
        <span className="fpPrice">Starting from $10</span>
        <div className="fpRating">
          <button>Book Now</button>
          <span>Excellent</span>
        </div>
      </div>
      <div className="featuredItem">
        <img
          src="https://varioproductions.com/wp-content/uploads/2020/02/5-Event-Tech-Trends-to-Watch-Out-For-in-2020-scaled-1.jpg"
          alt=""
          className="featuredImg"
        />
        {/* <div className="featuredTitles">
          <h1>Event Tech Trends</h1>
          
        </div> */}
         <span className="fpName">Event Tech Trends</span>
        <span className="fpCity">Giza</span>
        <span className="fpPrice">Starting from $11</span>
        <div className="fpRating">
          <button>Book Now</button>
          <span>Excellent</span>
        </div>
      </div>
            <div className="featuredItem">
        <img
          src="https://purppleevents.com/wp-content/uploads/2023/05/IMG_7376-1024x1024.jpg"
          alt=""
          className="featuredImg"
        />
        {/* <div className="featuredTitles">
          <h1>Medical Conference</h1>
          
        </div> */}
         <span className="fpName">Medical Conference</span>
        <span className="fpCity">Cairo</span>
        <span className="fpPrice">Starting from $16</span>
        <div className="fpRating">
          <button>Book Now</button>
          <span>Excellent</span>
        </div>
      </div>
            <div className="featuredItem">
        <img
          src="https://ucarecdn.com/84c8ad39-82dc-414e-8819-89c568bc28e5/-/crop/4032x2017/0,504/-/resize/2000x1000/"
          alt=""
          className="featuredImg"
        />
        {/* <div className="featuredTitles">
          <h1>Plant Event</h1>
          
        </div> */}
         <span className="fpName">Plant Event</span>
        <span className="fpCity">Cairo</span>
        <span className="fpPrice">Starting from $3</span>
        <div className="fpRating">
          <button>Book Now</button>
          <span>Excellent</span>
        </div>
        
      </div>

      <div className="featuredItem">
        <img
          src="https://plasticcontainercity.com/media/magefan_blog/title2.jpg"
          alt=""
          className="featuredImg"
        />
        {/* <div className="featuredTitles">
          <h1>Cooking Festival</h1>
          
        </div> */}
         <span className="fpName">Cooking Festival</span>
        <span className="fpCity">Cairo</span>
        <span className="fpPrice">Starting from $10</span>
        <div className="fpRating">
          <button>Book Now</button>
          <span>Excellent</span>
        </div>
      </div>
       <div className="featuredItem">
        <img
          src="https://madreshoy.com/wp-content/uploads/2018/11/ni%C3%B1os-pintando.jpg"
          alt=""
          className="featuredImg"
        />
        {/* <div className="featuredTitles">
          <h1>Cooking Festival</h1>
          
        </div> */}
         <span className="fpName">Children Hobbies Event</span>
        <span className="fpCity">Madrid</span>
        <span className="fpPrice">Starting from $2</span>
        <div className="fpRating">
          <button>Book Now</button>
          <span>Excellent</span>
        </div>
      </div>
    </div>
  );
};

export default Featured;