import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className='parent'>

      <Card user='Raunak Singh' Age={20} img='https://images.unsplash.com/photo-1780789594881-dce91660ac13?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' p=<p>hi</p>  />
      <Card user='Raj Sahu' Age={19} img='https://images.unsplash.com/photo-1780914436167-592f17d46d1e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' p=<p>hello</p> />
      <Card user='Om Patel' Age={19} img='https://images.unsplash.com/photo-1781026816764-4bc19cad5529?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' p=<p>haha</p> />


    </div>
  )

}

export default App