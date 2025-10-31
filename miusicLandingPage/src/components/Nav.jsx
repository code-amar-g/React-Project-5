import React from 'react'

function Nav() {
  return (
    <div className='w-full h-20 flex items-center justify-around'>
        <div className='font-bold text-green-500 text-2xl'>MUSICLY</div>

        <div className='flex gap-2 items-center cursor-pointer bg-gray-800 px-4 py-2 rounded-3xl text-white'>

          <img className='w-6 h-6' src="/public/imgs/search.png"/>
          <input className='px-4 py-1 rounded-2xl border-amber-100 outline-none ' type="text" placeholder='Search ' />
          
        </div>

        <div className='flex gap-8 cursor-pointer items-center'>
          
          <img className='w-7 h-7' src="/public/imgs/seting.png"/>
          <img className='w-6 h-6' src="/public/imgs/bell.png"/>
          <div className='bg-gray-200 rounded-4xl px-5.5 py-4'>
            <img className=' w-4 h-7 ' src="/public/imgs/pin.png"/>
          </div>

        </div>
    </div>
  )
}

export default Nav