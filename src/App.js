import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes,Route } from 'react-router-dom';
import home from './pages/home/home';
// import List from './pages/list/List';
import Event from './pages/event/Event';

function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" Component={home} />
      {/* <Route path="/event" Component={List} /> */}
      <Route path="/event/:id" Component={Event} />

    </Routes>
    </BrowserRouter>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

export default App
