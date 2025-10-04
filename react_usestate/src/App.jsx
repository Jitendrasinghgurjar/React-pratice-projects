import React, { useState } from 'react'

const App = () => {
  const [value, setValue] = useState({name:"jitu",married:true})
  return (
    <div className='p-6'>
      <h1>{value.name}</h1>
      <h1>{value.married.toString()}</h1>
      <button onClick={()=>setValue({...value, married: !value.married})} className='px-4 py-4 rounded-full bg-red-500'>change</button>
    </div>
  )
}

export default App