import "./event.css";
import Navbar from "../../components/Navbar/Navbar.jsx";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleArrowLeft,
  faCircleArrowRight,
  faCircleXmark,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

const Event = () => {
  const [slideNumber, setSlideNumber] = useState(0);
  const [open, setOpen] = useState(false);

  const photos = [
    {
      src: "https://images.squarespace-cdn.com/content/v1/54cc035ae4b02d65e6ef1cd9/3a5d2be3-d632-47c3-8767-d3661297ee11/IMG_8614.jpeg",
    },
    {
      src: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh7GtIEm-_pa62ZdVvagd0jsc8vYj5RTvnheVHauEK_aOt0hcTFmQtkIsqOTALeYOhV3-KLiQXsLpEZivu0ijtLocofhiofSdEsw0PZ2Hvjb5wemBMsGELOdjUN0iE_i0GGAeT_knqIIBc/s1600/WDW-EC-FlowerAndGarden-Italy2014-03_01.JPG",
    },
    {
      src: "https://c02.purpledshub.com/uploads/sites/40/2023/12/a5a45392566b4361_org_preview-scaled.jpg",
    },
    {
      src: "https://www.realsimple.com/thmb/P9g1f-xU0Zr2cq2_3dMwfXizZcM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/impossible-to-kill-outdoor-plants-1-2000-f513b0574cb04674a1bce40b832b28dd.jpg",
    },
    {
      src: "https://hips.hearstapps.com/hmg-prod/images/flower-bed-ideas-65d8d29419b3b.jpg?crop=0.669xw:1.00xh;0.166xw,0&resize=1200:*",
    },
    {
      src: "https://s3-eu-west-1.amazonaws.com/assets.botanic.cam.ac.uk/wp-content/uploads/2020/01/20180519-0077-2000x1125.jpg",
    },
  ];

  const handleOpen = (i) => {
    setSlideNumber(i);
    setOpen(true);
  };

  const handleMove = (direction) => {
    let newSlideNumber;

    if (direction === "l") {
      newSlideNumber = slideNumber === 0 ? 5 : slideNumber - 1;
    } else {
      newSlideNumber = slideNumber === 5 ? 0 : slideNumber + 1;
    }

    setSlideNumber(newSlideNumber)
  };

  return (
    <div>
      <Navbar />
      <Header type="list" />
      <div className="hotelContainer">
        {open && (
          <div className="slider">
            <FontAwesomeIcon
              icon={faCircleXmark}
              className="close"
              onClick={() => setOpen(false)}
            />
            <FontAwesomeIcon
              icon={faCircleArrowLeft}
              className="arrow"
              onClick={() => handleMove("l")}
            />
            <div className="sliderWrapper">
              <img src={photos[slideNumber].src} alt="" className="sliderImg" />
            </div>
            <FontAwesomeIcon
              icon={faCircleArrowRight}
              className="arrow"
              onClick={() => handleMove("r")}
            />
          </div>
        )}
        <div className="hotelWrapper">
          <button className="bookNow">Book Now!</button>
          <h1 className="hotelTitle">Plant Event</h1>
          <div className="hotelAddress">
            <FontAwesomeIcon icon={faLocationDot} />
            <span>10 Salah Salem St, El-Darb El-Ahmar, Al-Darb Al-Ahmar, Cairo Governorate</span>
          </div>
          <span className="hotelDistance">
            Excellent location 
          </span>
          <span className="hotelPriceHighlight">
            Book a ticket over $3 at this event
          </span>
          <div className="hotelImages">
            {photos.map((photo, i) => (
              <div className="hotelImgWrapper" key={i}>
                <img
                  onClick={() => handleOpen(i)}
                  src={photo.src}
                  alt=""
                  className="hotelImg"
                />
              </div>
            ))}
          </div>
          <div className="hotelDetails">
            <div className="hotelDetailsTexts">
              <h1 className="hotelTitle">Get Benefits and interest of Beutiful flowers</h1>
              <p className="hotelDesc">
                This event offers stunning scenery, many exotic and beautiful plants and flowers, 
                and you can learn about them and grow them at home. You can also buy and shop for some of them, 
                and delicious meals are served there. 
                With beautiful photos, 
                you'll truly say it was a wonderful day!

              </p>
            </div>
            <div className="hotelDetailsPrice">
              <h1>Perfect picnic for your children!</h1>
              <span>
                Located in the real heart of Cairo, this property has an
                excellent location score of 9.8!
              </span>
              <h2>
                <b>$3</b>
              </h2>
              <button>Book Now!</button>
            </div>
          </div>
        </div>
        
        <Footer />
      </div>
    </div>
  );
};

export default Event;