import React from 'react'

const Plan = () => {
  return (
    <div className="sticky top-[calc(100vh-48px-16px)] flex flex-col border-t border-stone-300 text-xs h-12 justify-end   ">
      <div className="flex justify-between items-center">
        <div>
          <p className='font-bold'>Enterprice</p>
          <p className='text-stone-500'>Pay as you go</p>
        </div>

        <button  className='bg-stone-200 transition-colors py-1 px-2 hover:bg-stone-300 duration-200'>Support</button>
      </div>
    </div>
  );
}

export default Plan
