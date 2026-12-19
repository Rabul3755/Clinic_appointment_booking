import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'
const SpecialityMenu = () => {
  return (
    <div id='speciality' className='flex flex-col items-center text-gray-600 gap-4 py-16'>
        <h1 className=' text-3xl font-medium'>Find by Speciality </h1>
        <p className='text-center text-sm sm:w-1/2'>Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free.</p>
        <div className='flex sm:justify-center gap-4 w-full overflow-scroll pt-5'>
          {specialityData.map((item, index) => (
            <Link onClick={()=>scrollTo(0,0)} className='flex flex-col items-center shrink-0 cursor-pointer  text-xs hover:-translate-y-2.5 transition-all duration-500  ' key={index} to={`/doctors/${item.speciality}`}>
              <img className='w-16 sm:w-24 mb-2 ' src={item.image} alt={item.name} />
              <p>{item.speciality}</p>
            </Link>
          ))}
        </div>
    </div>
  )
}

export default SpecialityMenu