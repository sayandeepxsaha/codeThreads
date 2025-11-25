import React from 'react'
import { assets } from '../assets/assets'
import { Star } from 'lucide-react'
const Login = () => {
    return (
        <div>
            <div className='min-h-screen flex flex-col md:flex-row'>
                {/* Background image */}
                <img src={assets.bgImage} alt="" className='absolute top-0 left-0 -z-1 w-full h-full object-cover' />
                {/* Left section*/}
                
                <div className='flex-1 flex flex-col items-start justify-between p-6 md:p-10 lg:pl-40'>
                    <img src={assets.logo} alt="" className='h-12 object-contain' />
                    <div className='flex-1 flex flex-col justify-center'>
                          <h1 className='text-3xl md:text-6xl md:pb-2 font-bold gradient-to-r
                     from-blue-400 to bg-indigo-500 bg-clip-text text-transparent'>
                        Stitching bugs to Solutions
                    </h1>
                    <p className='text-xl md:text-3xl text-blue-700'>
                        Code and Connect
                    </p>
                    </div>
                    <div className='flex items-centre max-md:mt-10'>
                        <img src={assets.group_users} alt="" className='h-8 md:h-10' />
                        <div>
                            <div className='flex'>
                                {Array(5).fill(0).map((_, index) => (<Star key={index}
                                 className='size-4 md:size-4.5 text-transparent fill-amber-500' />))}
                            </div>
                            <p>Solving Doubts of Every Developers</p>
                        </div>
                    </div>
                </div>
                <span className='md:h-10'></span>
            </div>
        </div>
    )
}

export default Login
