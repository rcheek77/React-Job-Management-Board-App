import './App.css';
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { createContext, useState } from 'react';
import { JobColumns } from './components/JobColumns';
import inProgressImg from './images/inprogress.jpg'
import toStartImg from './images/tostart.jpg'
import completedImg from './images/completed.jpg'

export const ThemeContext = createContext(null);

function App() {
  console.log("Section 1")

  const [theme, setTheme] = useState("light")

  const toggleTheme = ()=> {
    setTheme((curr) => (curr === "light" ? "dark" : "light"));
  }
  
  return (
    <>
    
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="App" id={theme} style={{height: '100vh'}}>
       
       <button onClick = {toggleTheme}>Light/Dark mode</button>
       
        <Header/>
          
            <main className='headerFunc'>
              <JobColumns imgIcon={toStartImg} status="Need to Start"/>
              <JobColumns imgIcon={inProgressImg} status="In Progress"/>
              <JobColumns imgIcon={completedImg} status="Completed"/>
            </main>

        <Footer/>
      </div>
    </ThemeContext.Provider>
    </>
  );
}

export default App;
