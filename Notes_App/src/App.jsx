import React from 'react'

const App = () => {
  return (
    <div className='flex flex-row'>

    {/* Left Area */}

      <div id='leftside' className='h-screen w-100 bg-gray-900 flex flex-col '>
        <h1 className='text-white p-4 mx-2 text-4xl'>Add Note</h1>

        <input type='text' placeholder='Enter the title' className='text-white border-2 outline-none w-80 rounded-2xl p-2 m-4'></input>

        <textarea type='text' placeholder='Enter the task' className='text-white border-2 outline-none w-80  h-50 rounded-2xl p-2 m-4'></textarea>

        <button className='text-white border-2 outline-none rounded-2xl w-30 mx-30 my-10 active:bg-emerald-300 active:text-black'>Add Note</button>

      </div>

    {/* Right Area*/}

      <div id='rightside' className='flex'>

      </div>
    </>
      
    
  )
}

export default App
