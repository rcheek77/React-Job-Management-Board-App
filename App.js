// copy and paste this code into App.js file to test

import React, { useState, createContext, useMemo, useEffect } from 'react';
import './App.css';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { JobColumns } from './components/JobColumns';
import inProgressImg from './images/inprogress.png';
import startImg from './images/tostart.jpg';
import completedImg from './images/completed.jpg';
import { AppForm } from './components/AppForm';

export const ThemeContext = createContext(null);

const StorageKey = "kanban_board_jobs";

function App() {
  const [theme, setTheme] = useState("light");
    const [job, setJobs] = useState(() => {                          // state for list of jobs
      try {                                                           // safety block to handle any errors that might happen when reading or parsing local storage data.
        const savedJobs = localStorage.getItem(StorageKey);    // if availabe, fetch the saved jobs string from local storage using storage key.
        return savedJobs ? JSON.parse(savedJobs) : [];                // Checks if data exists. If so, it converts the JSON string back into a JS array. If empty, it returns an empty array [].
      } catch (error) {                                                 // Catches any errors if the local storage data is corrupted or cannot be parsed
        console.error("Failed parsing local storage jobs payload:", error); // error logging if there is one
        return [];                                                          // return empty array if error occurs
      }
    });   

  const [searchTerm, setSearchTerm] = useState(""); 

  console.log("jobs:", job);

  const toggleTheme = () => {     
    setTheme((curr) => (curr === "light" ? "dark" : "light"));   
  };

  useEffect(()=> {
    localStorage.setItem(StorageKey, JSON.stringify(job));
  }, [job]);

  const contextValue = useMemo(() => ({ theme, toggleTheme }), [theme]);

  const handleDeleteJob = (idToDelete) => {
    // 1. Find the job to get its title/activity name for the message
    const jobToDelete = job.find((j) => j.id === idToDelete);
    const jobName = jobToDelete?.activity || "this job";

    // 2. Show the confirmation box
    const userConfirmed = window.confirm(`Are you sure you want to delete "${jobName}"?`);

    // 3. Only delete if the user clicks "OK"
    if (userConfirmed) {
      setJobs((currentJobs) => currentJobs.filter((j) => j.id !== idToDelete));
    }
  };


  const handleUpdateJob = (idToUpdate, updatedFields) => {
    setJobs((currentJobs) =>
      currentJobs.map((j) =>
        j.id === idToUpdate ? { ...j, ...updatedFields } : j
      )
    );
  };


  // calculation loop to filter down tasks based on search bar entries   
    const filteredJobs = useMemo(() => {     
      return job.filter((item) =>       
        item?.activity?.toLowerCase().includes(searchTerm.toLowerCase())     
      );   
    }, [job, searchTerm]);

  
  return (
    <ThemeContext.Provider value={contextValue}>
      <div className="App" id={theme} style={{ minHeight: '100vh' }}> 

        <div className="themeSwitchWrapper">
          <span className="themeSwitchLabel">
            {theme === "light" ? "☀️ Light" : "🌙 Dark"}
          </span>
          <label className="switchToggle" htmlFor="theme-slider-input">
            <input 
              id="theme-slider-input"
              type="checkbox" 
              checked={theme === "dark"} 
              onChange={toggleTheme} 
              aria-label="Toggle between light and dark theme mode"
            />
            <span className="sliderRound"></span>
          </label>
        </div> 

        <div className="searchBarContainer">
          <input 
            type="search"
            className="globalSearchInput"
            placeholder="🔍 Search jobs by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search jobs listed on the dashboard"
          />
          {searchTerm && (
            <button 
              type="button" 
              className="clearSearchBtn" 
              onClick={() => setSearchTerm("")}
              title="Clear filter text"
            >
              ✕
            </button>
          )}
        </div>

        <Header/> 
        <AppForm setJobs={setJobs} />
        
        <main className='headerfunc'>
          <JobColumns 
            imgIcon={startImg} 
            tit='Need to Complete' 
            status='toStart' 
            job={filteredJobs} 
            onDeleteJob={handleDeleteJob} 
            onUpdateJob={handleUpdateJob}
          /> 
          <JobColumns 
            imgIcon={inProgressImg} 
            tit='InProgress' 
            status='InProgress' 
            job={filteredJobs} 
            onDeleteJob={handleDeleteJob} 
            onUpdateJob={handleUpdateJob}
          /> 
          <JobColumns 
            imgIcon={completedImg} 
            tit='Completed' 
            status='Completed' 
            job={filteredJobs} 
            onDeleteJob={handleDeleteJob} 
            onUpdateJob={handleUpdateJob}
          /> 
        </main>

        <Footer/>
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
