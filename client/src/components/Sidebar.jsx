import { Protect, useClerk, useUser } from '@clerk/clerk-react'
import { FileText, House, Image, LogOut, SquarePen } from 'lucide-react'
import React from 'react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/ai', label: 'Dashboard', Icon: House },
  { to: '/ai/write-content', label: 'Write Content', Icon: SquarePen },
  { to: '/ai/generate-images', label: 'Generate Images', Icon: Image },
  { to: '/ai/review-resume', label: 'Review Resume', Icon: FileText },
]

const Sidebar = ({ sidebar, setSidebar }) => {
  const { user, isLoaded, isSignedIn } = useUser()
  const { signOut, openUserProfile } = useClerk()

  if (!isLoaded || !isSignedIn) {
    return null
  }

  return (
    <div
      className={`w-64 sm:w-60 bg-white border-r border-gray-200 flex flex-col justify-between items-center
      max-sm:absolute max-sm:z-50 max-sm:left-0 top-14 bottom-0
      ${sidebar ? 'translate-x-0' : 'max-sm:-translate-x-full'}
      transition-transform duration-300 ease-in-out
      h-[calc(100vh-3.5rem)] sm:h-full shrink-0`}
    >
      <div className='my-5 sm:my-7 w-full overflow-y-auto'>

        {/* User */}
        <img
          src={user.imageUrl}
          alt='User'
          className='w-12 h-12 sm:w-13 sm:h-13 rounded-full mx-auto object-cover'
        />

        <h1 className='mt-2 text-center font-medium text-sm sm:text-base truncate px-4'>
          {user.fullName}
        </h1>

        {/* Navigation */}
        <div className='px-3 sm:px-5 md:px-6 mt-5 text-sm text-gray-600 font-medium'>
          {navItems.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/ai'}
              onClick={() => setSidebar(false)}
              className={({ isActive }) =>
                `px-3 py-2.5 sm:px-3.5 sm:py-2.5 mb-1 flex items-center gap-3 rounded-lg transition-all
                ${
                  isActive
                    ? 'bg-gradient-to-r from-[#3C81F6] to-[#008ac3] text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-white' : 'text-gray-500'
                    }`}
                  />

                  <span className='truncate'>
                    {label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </div>

      </div>

      {/* User footer */}
      <div className='w-full border-t border-gray-200 p-3 sm:p-4 px-4 sm:px-5 md:px-7 flex items-center justify-between gap-2 shrink-0'>

        <div
          onClick={openUserProfile}
          className='flex gap-2 items-center cursor-pointer min-w-0'
        >
          <img
            src={user.imageUrl}
            className='w-8 h-8 rounded-full object-cover shrink-0'
            alt=''
          />

          <div className='min-w-0'>
            <h1 className='text-xs sm:text-sm font-medium truncate'>
              {user.fullName}
            </h1>

            <p className='text-xs text-gray-500 truncate'>
              <Protect plan='premium' fallback='Free'>
                Premium
              </Protect>{' '}
              Plan
            </p>
          </div>
        </div>

        <LogOut
          onClick={signOut}
          className='w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-gray-400 hover:text-gray-700 transition cursor-pointer'
        />

      </div>
    </div>
  )
}

export default Sidebar