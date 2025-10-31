import React from 'react'

function LeftBox() {
  return (
    <div className='w-full h-130 flex items-center justify-center flex-col gap-5'>
        <div className='overflow-hidden'>
            <img className='w-140 rounded-xl' src="/public/imgs/html.jpg" />
        </div>
        <div className='flex gap-10'> 
          <div className='w-22 p-2 rounded-2xl bg-gray-800 hover:bg-gray-900 duration-300 ease-out  flex flex-col gap-2 items-center cursor-pointer'>
            <img className='w-20 rounded-full' src="/public/imgs/p2.jpg" />
            <p className='font-bold text-white'>Ajay</p>
          </div>

          <div className='w-22 p-2 rounded-2xl bg-gray-800 hover:bg-gray-900 duration-300 ease-out  flex flex-col gap-2 items-center cursor-pointer'>
            <img className='w-20 rounded-full' src="/public/imgs/p3.jpg" />
            <p className='font-bold text-white'>Amar</p>
          </div>

          <div className='w-22 p-2 rounded-2xl bg-gray-800 hover:bg-gray-900 duration-300 ease-out  flex flex-col gap-2 items-center cursor-pointer'>
            <img className='w-20 rounded-full' src="/public/imgs/p4.jpg" />
            <p className='font-bold text-white'>Amar</p>
          </div>

          <div className='w-22 p-2 rounded-2xl bg-gray-800 hover:bg-gray-900 duration-300 ease-out  flex flex-col gap-2 items-center cursor-pointer'>
            <img className='w-20 rounded-full' src="/public/imgs/p5.jpg" />
            <p className='font-bold text-white'>Amar</p>
          </div>

          <div className='w-22 p-2 rounded-2xl bg-gray-800 hover:bg-gray-900 duration-300 ease-out  flex flex-col gap-2 items-center cursor-pointer'>
            <img className='w-20 rounded-full' src="/public/imgs/p6.jpeg" />
            <p className='font-bold text-white'>Deepak</p>
          </div>

          <div className='w-22 p-2 rounded-2xl bg-gray-800 hover:bg-gray-900 duration-300 ease-out flex flex-col gap-2 items-center cursor-pointer'>
            <img className='w-20 rounded-full' src="/public/imgs/p1.jpg" />
            <p className='font-bold text-white'>Amar</p>
          </div>

        </div>

    </div>
  )
}

export default LeftBox