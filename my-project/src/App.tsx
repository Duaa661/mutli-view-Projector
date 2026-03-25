import React from 'react'
import DagDrop from './pages/DagDrop'
import { Link } from 'react-router-dom'
const App = () => {
  return (
    <div>
      <Link to="/kan" >1. Kanban Board View page -- Click</Link><br/>
      <Link to="/drag">2. DagDrop page -- Click</Link><br/>
      <Link to="/virtual">3. Virtual List page -- Click</Link> <br/>
      <Link to="/live">4. Live Collaboration Indicators -- Click</Link> <br/>
      <Link to="/filter">4. Filter and Empty state -- Click</Link> 
    </div>
  )
}

export default App
