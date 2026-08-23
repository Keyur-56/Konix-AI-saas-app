import React, { useState } from 'react'
import Markdown from 'react-markdown'

const CreationItem = ({ item }) => {
    const [expanded, setExpanded] = useState(false)
  return (
    <div onClick={()=> setExpanded(!expanded)} className='w-full max-w-5xl p-3 sm:p-4 md:p-5 bg-white border border-gray-200 rounded-lg cursor-pointer hover:shadow-sm transition-shadow duration-200'>
      
      <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-4'>
        
        <div className='min-w-0 flex-1'>
          <h2 className='text-sm sm:text-base font-medium text-slate-700 break-words line-clamp-2'>
            {item.prompt}
          </h2>

          <p className='mt-1 text-xs sm:text-sm text-gray-500 truncate'>
            {item.type} - {new Date(item.created_at).toLocaleDateString()}
          </p>
        </div>

        <button className='self-start sm:self-center shrink-0 bg-[#eff6ff] border border-[#bfdbfe] text-[#008ac3] px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm whitespace-nowrap'>
          {item.type}
        </button>

      </div>
      {
        expanded && (
            <div>
                {item.type === 'image' ? (
                    <div>
                        <img src={item.content} alt="image" className='mt-3 w-full max-w-md' />
                    </div>
                ) : (
                    <div className='mt-3 h-full overscroll-y-scroll text-sm text-slate-700'>
                        <div className='reset-tw'>
                            <Markdown>{item.content}</Markdown>
                        </div>
                    </div>
                )}
            </div>
        )
      }

    </div>
  )
}

export default CreationItem