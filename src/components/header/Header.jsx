// import "./Header.css"
// import {FontAwesomeIcon} from "@fortawesome/react-fontawesome"
// import {faIcons} from "@fortawesome/free-solid-svg-icons"
// const Header =()=>{
//     return(
//         <div className="header">
//             <div className="headerList">
//                 <div className="headerListItem">
//                   <FontAwesomeIcon icon={faIcons} /> 
//                 </div>
//             </div>
//         </div>
//     )
// }

import {
  faIcons,
  faCalendarDays,
  faCar,
  faPerson,
  faUtensils,
  faCartShopping,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./Header.css"
 import eventimage1 from "../imgs/eventimage1.jpg";
// import { DateRange } from "react-date-range";
// import { useState } from "react";
// import "react-date-range/dist/styles.css"; // main css file
// import "react-date-range/dist/theme/default.css"; // theme css file
// import { format } from "date-fns";
// import { useNavigate } from "react-router-dom";

const Header = ({ type }) => {
//   const [destination, setDestination] = useState("");
//   const [openDate, setOpenDate] = useState(false);
//   const [date, setDate] = useState([
//     {
//       startDate: new Date(),
//       endDate: new Date(),
//       key: "selection",
//     },
//   ]);
//   const [openOptions, setOpenOptions] = useState(false);
//   const [options, setOptions] = useState({
//     adult: 1,
//     children: 0,
//     room: 1,
//   });

//   const navigate = useNavigate();

//   const handleOption = (name, operation) => {
//     setOptions((prev) => {
//       return {
//         ...prev,
//         [name]: operation === "i" ? options[name] + 1 : options[name] - 1,
//       };
//     });
//   }; <FontAwesomeIcon icon={faCartShopping} />

//   const handleSearch = () => {
//     navigate("/event", { state: { destination, date, options } });
//   };

  return (
    <div className="header">
      <div >
        <div className="headerList">
          <div className="headerListItem active">
            <FontAwesomeIcon icon={faIcons} />
            <span>Be With us</span>
          </div>
          <div className="headerListItem">
            <FontAwesomeIcon icon={faUtensils} />
            <span>Meals</span>
          </div>
          <div className="headerListItem">
            <FontAwesomeIcon icon={faCar} />
            <span>Transport</span>
          </div>
          <div className="headerListItem">
            <FontAwesomeIcon icon={faIcons} />
            <span>Attractions</span>
          </div>
          <div className="headerListItem">
            <FontAwesomeIcon icon={faCartShopping} />
            <span>Shopping Places</span>
          </div>
           
           
           
           {/* <img src={eventimage1} /> */}
          </div>
          <div>
             <h1 className="headerTitle">
              Have a fun and useful time at a reasonable price.
            </h1>
        </div>
        {/* {type !== "list" && (
          <>
            <h1 className="headerTitle">
              A lifetime of discounts? It's Genius.
            </h1>
            <p className="headerDesc">
              Get rewarded for your travels – unlock instant savings of 10% or
              more with a free Lamabooking account
            </p>
            <button className="headerBtn">Sign in / Register</button>
            <div className="headerSearch">
              <div className="headerSearchItem">
                <FontAwesomeIcon icon={faBed} className="headerIcon" />
                <input
                  type="text"
                  placeholder="Where are you going?"
                  className="headerSearchInput"
                  onChange={(e) => setDestination(e.target.value)}
                />
              </div>
              <div className="headerSearchItem">
                <FontAwesomeIcon icon={faCalendarDays} className="headerIcon" />
                <span
                  onClick={() => setOpenDate(!openDate)}
                  className="headerSearchText"
                >{`${format(date[0].startDate, "MM/dd/yyyy")} to ${format(
                  date[0].endDate,
                  "MM/dd/yyyy"
                )}`}</span>
                {openDate && (
                  <DateRange
                    editableDateInputs={true}
                    onChange={(item) => setDate([item.selection])}
                    moveRangeOnFirstSelection={false}
                    ranges={date}
                    className="date"
                    minDate={new Date()}
                  />
                )}
              </div>

            
            </div>
          </>
        )} */}
      </div>
    </div>
  );
};

export default Header