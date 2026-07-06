import React, { useState } from "react"; 
import { FormButton } from "./FormButtons";
import deleteIcon from '../images/delete.png';
import '../components/JobStatus.css';

export const JobStatus = ({ id, activity, category, status, createdAt, onDelete, onUpdateJob }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedActivity, setEditedActivity] = useState(activity);
  const [editedStatus, setEditedStatus] = useState(status);

  const handleDragStart = (e)=> {
    e.dataTransfer.setData("text/plain", id.toString());
    e.currentTarget.classList.add("dragging");
  };

  const handleDragEnd =(e)=> {
    e.currentTarget.classList.remove("dragging");
  }

  const handleSave = () => {
    if (!editedActivity.trim()) return;
    
    // Pass the updated details back up to App.js state
    onUpdateJob(id, {
      activity: editedActivity.trim(),
      status: editedStatus
    });
    
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <article className='jobStateArt editingMode' style={{ padding: '15px', border: '1px solid #007bff' }}>
        <input 
          type="text" 
          value={editedActivity} 
          onChange={(e) => setEditedActivity(e.target.value)}
          style={{ width: '100%', padding: '6px', marginBottom: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
          <select 
            value={editedStatus} 
            onChange={(e) => setEditedStatus(e.target.value)}
            style={{ padding: '5px', borderRadius: '4px' }}
          >
            <option value="toStart">To Start</option>
            <option value="InProgress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <div style={{ display: 'flex', gap: '5px' }}>
            <button 
              onClick={handleSave} 
              style={{ background: '#28a745', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
            >
              Save
            </button>
            <button 
              onClick={() => { setIsEditing(false); setEditedActivity(activity); setEditedStatus(status); }} 
              style={{ background: '#6c757d', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
            >
              Cancel
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className='jobStateArt'
      draggable="true"
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      style={{cursor: 'grab'}}
      >
      <p className='textArticle'>{activity}</p>

      {createdAt && (
        <span style={{ fontSize: '11px', color: '#999', display: 'block', marginBottom: '8px' }}>
          📅 {createdAt}
        </span>
      )}
      
      <div className='jobBox'>
        <div className='jobStateBox'>
          {category && category.length > 0 ? (
            category.map((cat) => (
              <FormButton 
                key={cat} 
                value={cat} 
                selectCategory={() => {}} 
                selected={true} 
              />
            ))
          ) : (
            <span style={{ fontSize: '11px', color: '#888' }}>No categories</span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Edit Trigger Button */}
          <button 
            onClick={() => setIsEditing(true)}
            style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}
          >
            Edit
          </button>

          <div className='jobDelete' onClick={() => onDelete(id)} style={{ cursor: 'pointer' }}>
            <img className="deletingImg" src={deleteIcon} alt='Delete task' />
          </div>
        </div>
      </div>
    </article>
  );
};
