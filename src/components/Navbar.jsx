import React from 'react'
import { SiTodoist } from "react-icons/si";

const Navbar = () => {
    return (
        <nav className='flex justify-around items-center py-3 bg-teal-400'>
            <div className="log">
                <span className='font-bold text-xl mx-9 flex items-center gap-2 text-white'>
                    iTodo<SiTodoist />
                </span>
            </div>
            <ul className="flex gap-8 mx-9">
                <li className='cursor-pointer text-white hover:text-teal-100 font-medium hover:font-bold transition-all text-sm'>Home</li>
                <li className='cursor-pointer text-white hover:text-teal-100 font-medium hover:font-bold transition-all text-sm'>Your Tasks</li>
            </ul>
        </nav>
    )
}

export default Navbar