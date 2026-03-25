import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import App from './App.tsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import DagDrop from './pages/DagDrop.tsx'
import Kanban from './pages/Kanban.tsx'
import Virtuallist from './pages/Virtual-list.tsx'
import LiveCollaboration from './pages/LiveCollaboration.tsx'
import FiltersPage from './pages/FilterData.tsx'


const data = Array.from({ length: 500 }, (_, i) => ({
  id: i,
  title: `Task ${i}`
}));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App />} />
        <Route path='/drag' element={<DagDrop />} />
        <Route path='/kan' element={<Kanban />} />
       <Route  path="/virtual" element={ <Virtuallist  data={data} renderRow={(item) => <div>{item.title}</div>}/>}/>
        <Route path='/live' element={<LiveCollaboration />} />
         <Route path='/filter' element={<FiltersPage/>} />
     </Routes>
    </BrowserRouter>
  </StrictMode>,
)
