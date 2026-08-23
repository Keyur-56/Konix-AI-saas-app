import React from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'

const Hero = () => {
    const navigate = useNavigate()
  return (
    <div className="px-4 sm:px-20 xl:px-32 relative inline-flex flex-col w-full justify-center min-h-screen
    bg-[linear-gradient(rgba(147,197,253,0.25),rgba(147,197,253,0.25)),url('/gradientBackground.png')]
    bg-cover bg-no-repeat">  
      <div className='text-center mb-6'>
        <h1 className='text-3xl sm:text-5xl md:text-6xl 2xl:text-7xl font-semibold
        mx-auto leading-[1.2]'>Turn Ideas Into Amazing <br />
        Content With <span className='text-primary'>AI Tools</span></h1>
        <p className='mt-4 max-w-xs sm:max-w-lg 2xl:max-w-xl m-auto max-sm:text-xs text-gray-600'>
            Take your content creation to the next level with premium AI tools.</p>
      </div>

      <div className='flex flex-wrap justify-center gap-4 text-sm max-sm:text-xs'>
        <button onClick={() => navigate('/ai')} className='bg-primary text-white px-10 py-3 rounded-lg hover:scale-102 active:scale-95
        transition cursor-pointer'>Create</button>
        <button className='bg-white px-10 py-3 rounded-lg border border-gray-300 hover:scale-102 active:scale-95
        transition cursor-pointer'>Demo</button>
      </div>

    </div>
  )
}

export default Hero
