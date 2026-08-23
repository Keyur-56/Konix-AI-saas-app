import React, { useEffect, useState } from 'react'
import { dummyCreationData } from '../assets/assets'
import { Gem, Sparkles } from 'lucide-react'
import { Protect } from '@clerk/clerk-react'
import CreationItem from '../components/CreationItem'

const Dashboard = () => {

  const [creation, setCreation] = useState([])

  const getDashboardData = async () => {
    setCreation(dummyCreationData)
  }

  useEffect(() => {
    getDashboardData()
  }, [])

  return (
    <div className='h-full overflow-y-auto p-3 sm:p-4 md:p-6 lg:p-8'>

      {/* Cards */}
      <div className='flex flex-col sm:flex-row justify-start gap-3 sm:gap-4 flex-wrap'>

        {/* Total Creations */}
        <div className='flex justify-between items-center w-full sm:w-72 lg:w-80 p-4 sm:p-5 px-5 sm:px-6 bg-white rounded-xl border border-gray-200 shadow-sm'>

          <div className='text-slate-600'>
            <p className='text-xs sm:text-sm'>
              Total Creations
            </p>

            <h2 className='text-xl sm:text-2xl font-semibold text-slate-800'>
              {creation.length}
            </h2>
          </div>

          <div className='w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-gradient-to-br from-[#3588f2] to-[#008ac3] text-white flex justify-center items-center shrink-0'>
            <Sparkles className='w-5 h-5 sm:w-6 sm:h-6 text-white' />
          </div>

        </div>


        {/* Active Plan */}
        <div className='flex justify-between items-center w-full sm:w-72 lg:w-80 p-4 sm:p-5 px-5 sm:px-6 bg-white rounded-xl border border-gray-200 shadow-sm'>

          <div className='text-slate-600'>
            <p className='text-xs sm:text-sm'>
              Active Plan
            </p>

            <h2 className='text-xl sm:text-2xl font-semibold text-slate-800'>
              <Protect plan='premium' fallback="Free">
                Premium
              </Protect>
            </h2>
          </div>

          <div className='w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-gradient-to-br from-[#3588f2] to-[#008ac3] text-white flex justify-center items-center shrink-0'>
            <Gem className='w-5 h-5 sm:w-6 sm:h-6 text-white' />
          </div>

        </div>

      </div>


      {/* Recent Creations */}
      <div className='mt-6 sm:mt-8 space-y-3'>

        <p className='mb-3 sm:mb-4 text-base sm:text-lg font-medium text-slate-700'>
          Recent Creation
        </p>

        <div className='w-full space-y-3'>
          {
            creation.map((item) => (
              <CreationItem
                key={item.id}
                item={item}
              />
            ))
          }
        </div>

      </div>

    </div>
  )
}

export default Dashboard