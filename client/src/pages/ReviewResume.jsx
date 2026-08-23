import { FileText, Sparkles } from 'lucide-react';
import React, { useState } from 'react'

const ReviewResume = () => {

    const [input, setInput] = useState('')

    const onSubmitHandler = async(e) => {
        e.preventDefault();
    }

  return (
    <div className='h-full overflow-y-auto p-3 sm:p-4 md:p-6 lg:p-8 flex flex-col lg:flex-row items-stretch lg:items-start gap-4 sm:gap-5 text-slate-700'>

      {/* Configuration */}
      <form
        onSubmit={onSubmitHandler}
        className='w-full lg:flex-1 max-w-2xl lg:max-w-lg p-4 sm:p-5 md:p-6 bg-white rounded-lg border border-gray-200 shadow-sm'
      >
        <div className='flex items-center gap-3'>
          <Sparkles className='w-5 h-5 sm:w-6 sm:h-6 text-[#008ac3] shrink-0' />

          <h1 className='text-lg sm:text-xl font-semibold'>
            Resume Review
          </h1>
        </div>

        <p className='mt-5 text-sm font-medium'>
          Upload Resume
        </p>

        <input
          onChange={(e) => setInput(e.target.files[0])}
          type='file'
          accept='application/pdf'
          className='w-full p-2 px-3 mt-2 outline-none text-sm rounded-md border border-gray-300 focus:border-[#008ac3] transition'
          required
        />

        <p className='mt-1 text-xs text-gray-500 font-light'>
          Supports PDF resume only!
        </p>

        <button
          className='w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#226bff] to-[#008ac3] text-white px-4 py-2.5 mt-6 text-sm rounded-lg cursor-pointer hover:opacity-90 transition'
        >
          <FileText className='w-5' />
          Review Resume
        </button>
      </form>


      {/* Generated Content */}
      <div className='w-full lg:flex-1 max-w-2xl lg:max-w-lg p-4 sm:p-5 md:p-6 bg-white rounded-lg flex flex-col border border-gray-200 min-h-[300px] sm:min-h-[384px] max-h-[600px] shadow-sm'>

        <div className='flex items-center gap-3'>
          <FileText className='w-4 h-4 sm:w-5 sm:h-5 text-[#008ac3] shrink-0' />

          <h1 className='text-lg sm:text-xl font-semibold'>
            Analysis Results
          </h1>
        </div>

        <div className='flex-1 flex justify-center items-center p-4'>
          <div className='text-xs sm:text-sm text-center flex flex-col items-center gap-4 sm:gap-5 text-gray-400 max-w-sm'>

            <FileText className='w-8 h-8 sm:w-9 sm:h-9' />

            <p>
              Upload a resume & click "Review resume" to get started
            </p>

          </div>
        </div>
      </div>
    </div>

  )
}

export default ReviewResume
