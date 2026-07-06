import React, { useState } from 'react';
import '../components/Appform.css';
import { FormButton } from './FormButtons';

// Full list of master categories
const AVAILABLE_CATEGORIES = [
  "ReadEmails", 
  "SendEmails", 
  "WebParsing", 
];

export const AppForm = ({setJobs}) => {
  const [activityformdata, setActivityFormData] = useState({
    activity: "",
    status: "InProgress",
    category: []
  });
  
  const [error, setError] = useState("");
  // State to track search input
  const [searchTerm, setSearchTerm] = useState("");

  const callFunctionForm = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    
    if (name === "activity") {
      setError("");
    }
    
    setActivityFormData(ini => {
      return { ...ini, [name]: value };
    });
  };

  const CallSubmitForm = (e) => {
    e.preventDefault();
    
    if (!activityformdata.activity.trim()) {
      setError("Job description cannot be empty!");
      return; 
    }

    const localTimeStamp = new Date().toLocaleDateString();

    setJobs((prevJobs) => [
      ...prevJobs,
      {
        id: Date.now(), // <-- THIS IS CRUCIAL. It gives each job its own numeric ID.
        ...activityformdata,
        activity: activityformdata.activity.trim(),
        createdAt: localTimeStamp
      }
    ]);

    console.log("--- Job Details Log ---", activityformdata);

    // Reset everything upon successful submission
    setActivityFormData({
          activity: "",
          status: "InProgress",
          category: []
        });
        setSearchTerm("");
        setError("");
      };

  const validateCategory = (cat) => {
    return activityformdata.category.some(item => item === cat);
  };

  const handleCategoryToggle = (cat) => {
    setActivityFormData((prev) => {
      const isSelected = prev.category.includes(cat);

      if (isSelected) {
        setError(""); 
        return {
          ...prev,
          category: prev.category.filter((item) => item !== cat),
        };
      }

      if (prev.category.length >= 3) {
        setError("You can only select up to 3 categories!");
        return prev; 
      }

      setError(""); 
      return {
        ...prev,
        category: [...prev.category, cat],
      };
    });
  };

  // Filter master list based on search term string
  const filteredCategories = AVAILABLE_CATEGORIES.filter(cat =>
    cat.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className='formheader'>
      <form onSubmit={CallSubmitForm}>
        <input 
          name="activity" 
          type="text" 
          className='bot_in' 
          placeholder='Enter the job'
          value={activityformdata.activity}
          onChange={callFunctionForm}
        />
        
        {error && (
          <div className="error-message" style={{ color: 'red', fontSize: '13px', marginTop: '5px' }}>
            {error}
          </div>
        )}
        
        <div className='formdetails'>
          

          {/* Dynamically mapped button list */}
          <div className='bottomline' style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {filteredCategories.length > 0 ? (
              filteredCategories.map((cat) => (
                <FormButton 
                  key={cat}
                  value={cat} 
                  selectCategory={handleCategoryToggle} 
                  selected={validateCategory(cat)} 
                />
              ))
            ) : (
              <span style={{ fontSize: '13px', color: '#888' }}>No matching categories found.</span>
            )}
          </div>

          {activityformdata.category.length > 0 && (
            <div className="selected-categories-preview">
              <strong>Active Categories: </strong>
              {activityformdata.category.map((cat) => (
                <span className='category-badge' key={cat}>
                  {cat}
                </span>
              ))}
              
              <button 
                type="button" 
                onClick={() => setActivityFormData(prev => ({ ...prev, category: [] }))}
                style={{ marginLeft: '10px', background: '#ff1f1f', color: 'white', border: 'none', borderRadius: '4px', padding: '2px 8px', cursor: 'pointer', fontSize: '16px' }}
              >
                Clear Categories
              </button>
            </div>
          )}

          <div>
            <select 
              name="status" 
              className='jobStatus'
              value={activityformdata.status}
              onChange={callFunctionForm}
            >
              <option value="toStart">To Start</option>
              <option value="InProgress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
            <button type='submit' className='submitdata'>Add Jobs</button>
          </div>
        </div>
      </form>
    </div>
  );
};
