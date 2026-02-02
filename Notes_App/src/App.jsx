import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [task, setTask] = useState([]);

  function submitHandler(e){
    e.preventDefault();
    if(title===''){
          alert("Please enter title ")
        }

        else if(note===''){
          alert("Please enter note");
        }

        else{

          let copyTask = [...task];
          copyTask.push({title,note});
          setTask(copyTask);
          setTitle('');
          setNote('');
          console.log(title + "\n" + note);
          console.log("Note Added");

        }
  }
  
  return (
    <div className='flex flex-row gap-1'>

    {/* Left Area */}

      <form onSubmit={(e)=>{
        
        submitHandler(e);

      }}>

        <div id='leftside' className='h-screen w-100 bg-gray-900 flex flex-col '>
        <h1 className='text-white p-8 mx-2 text-4xl'>Add Note</h1>

        <input value={title}
        onChange={(e)=>{
          setTitle(e.target.value);
        }}
        
        type='text' placeholder='Enter the title' className='text-white border-2 outline-none w-80 rounded-2xl p-2 m-4'></input>

        <textarea value={note}
        onChange={(e)=>{
          setNote(e.target.value);
        }}
        
        type='text' placeholder='Enter the task' className='text-white border-2 outline-none w-80  h-50 rounded-2xl p-2 m-4'></textarea>

        <button className='text-white border-2 outline-none rounded-2xl w-30 mx-30 my-10 active:bg-emerald-300 active:text-black'>Add Note</button>

      </div>
      </form>

    {/* Right Area*/}

      <div id='rightside' className='flex flex-col bg-cyan-900 h-screen w-screen flex-wrap overflow-y-auto p-3'>
        <h1 className='text-white text-4xl p-4 mx-2'>Recent Notes</h1>

        <div id='card_parent' className='flex flex-row gap-3'>

          {task.map(function(elem,idx){
            return (
            
              <div id={idx} className='h-fit w-50 bg-white flex flex-col p-3 m-8 rounded-2xl'>
                
                <h1 className='text-3xl border-b-2 p-2'>{elem.title}</h1>
                <p className='m-3'>{elem.note}</p>
                
              </div>
              
            )
          })}
        
        </div>
        

      </div>
    </div>
    
  )
}

export default App
