import React from 'react'
import { useState ,useEffect} from 'react'
import axios from 'axios'
const App = () => {
 
  const [notes, setnotes] = useState([])
  function getNotes(){
     axios.get("http://localhost:3000/note")
  .then((response)=>{
    setnotes(response.data.data)
  })
  }
  useEffect(()=>{
    getNotes()
  },[])

  function handleSubmit(e){
    e.preventDefault();
    const title=e.target.elements[0].value;
    const description=e.target.elements[1].value;
    console.log(title, description);
    axios.post("http://localhost:3000/note",
      {title,description}
    ).then((res=>{
      console.log(res.data);     
      getNotes()
    }))
  }
  function handleDelete(noteId){
    axios.delete(`http://localhost:3000/note/${noteId}`)
    .then((res)=>[
      console.log(res.data),
      getNotes()
    ])
  }

  return (
   <>
   <form className='note-created-form' onSubmit={handleSubmit}>
    <input type="text" placeholder='title' />
    <input type="text" placeholder='description' />
    <button>Create Note</button>
   </form>
   <div className="notes">
    {
      notes.map(note=>{
        return (
<div className="note">
      <h1>{note.title}</h1>
    <p>{note.description}</p>
    <button onClick={()=>handleDelete(note._id)}>Delete</button>
    </div>
        )
      })
    }
    
   </div>
   </>
  )
}

export default App
