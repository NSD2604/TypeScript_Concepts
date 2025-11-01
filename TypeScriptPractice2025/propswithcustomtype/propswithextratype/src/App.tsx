import React from 'react'
import Students from './Students'



const App = () => {
  return (  
    <div>
  <Students name="Nithish" classN='PUC' Marks={400} Result='Pass'>
<h4>St Mmary's College</h4>
    </Students>
  <Students name="Amogh," classN='PUC' Marks={500} Result='Pass'>
    <h4>St Mmary's College</h4>
    </Students>
    </div>
  )
}

export default App
