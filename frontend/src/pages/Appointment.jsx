import React, { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { useEffect } from "react";
import { assets } from "../assets/assets";
import RelatedDoctors from "../components/RelatedDoctors";
import { Footer } from "../components/Footer";

const Appointment = () => {
  const { docId } = useParams();
  const { doctors, currencySymbol } = useContext(AppContext);
  const [docInfo, setDocInfo] = useState(null);
  const [docSlot, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const fetchDocInfo = async () => {
    const docInfo = doctors.find((doc) => doc._id === docId);
    setDocInfo(docInfo);
  };

  const getAvailableSlots = () => {
    setDocSlots([]);

    const today = new Date();
    

    for (let i = 0; i < 7; i++) {
      const currDate = new Date(today);
      currDate.setDate(today.getDate() + i);

      const endTime = new Date(currDate);
      endTime.setHours(21, 0, 0, 0);

      if (i === 0) {
        currDate.setHours(currDate.getHours() + 1);
        currDate.setMinutes(currDate.getMinutes() > 30 ? 30 : 0);
        currDate.setSeconds(0, 0);
      } else {
        currDate.setHours(10, 0, 0, 0);
      }

      let timeSlot = [];

      while (currDate < endTime) {
        const formattedTime = currDate.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        });

        timeSlot.push({
          datetime: new Date(currDate),
          time: formattedTime,
        });

        currDate.setMinutes(currDate.getMinutes() + 30);
      }
      setDocSlots((prevSlots) => [...prevSlots, timeSlot]);
    }

    
  };

  useEffect(() => {
    getAvailableSlots();
  }, [docInfo]);

  useEffect(() => {
    fetchDocInfo();
  }, [doctors, docId]);
  return (
    docInfo && (
      <div>
        <div className="flex flex-col sm:flex-row gap-4">
          <div>
            <img
              className="bg-primary w-full sm:max-w-72 rounded-lg"
              src={docInfo.image}
              alt=""
            />
          </div>
          <div className="flex-1 border border-gray-400 rounded-lg p-8 py-7 mx-2 bg-white sm:mx-0 -mt-20 sm:mt-0">
            <p className="flex items-center font-medium text-2xl text-gray-900 gap-2">
              {docInfo.name}{" "}
              <img className="w-5" src={assets.verified_icon} alt="" />
            </p>
            <div
              className="flex
           items-center gap-2 text-sm mt-1
            text-gray-600"
            >
              <p>
                {docInfo.degree} - {docInfo.speciality}
              </p>
              <button className="py-0.5 text-xs px-2 border rounded-full">
                {docInfo.experience}
              </button>
            </div>
            <div>
              <p className="flex items-center text-gray-900 gap-1 tex-xs font-medium mt-3 ">
                About <img src={assets.info_icon} alt="" />
              </p>
              <p className="max-w-175 text-gray-900 text-sm mt-1">
                {docInfo.about}
              </p>
            </div>
            <p className="text-green-500 font-medium mt-4 ">
              Appointment Fee:{" "}
              <span className="text-green-500">
                {" "}
                {currencySymbol} {docInfo.fees}
              </span>{" "}
            </p>
          </div>
        </div>

        <div className="sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700 ">
          <p>Booking slots</p>
          <div className="flex gap-3 items-center w-full overflow-x-scroll mt-4">
            {docSlot.length &&
               docSlot.map((item, index) => (
                <div onClick={()=>setSlotIndex(index)}
                  className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex === index ? "bg-primary text-white" : "border border-gray-200"}`}
                  key={index}
                >
                  <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                  <p>{item[0] && item[0].datetime.getDate()}</p>
                </div>
              ))}
          </div>

          <div className="flex items-center w-full gap-3 overflow-x-scroll mt-4 ">{
            docSlot.length && docSlot[slotIndex].map((item,index)=>(
              <p className={`text-sm font-light flex shrink-0 px-5 py-2 rounded-full cursor-pointer`} key={index}>{item.time}</p>
            ))}</div>
        </div>
        <RelatedDoctors docId={docId} speciality={docInfo.speciality}/>
      
      </div>
    )
  );
};

export default Appointment;
