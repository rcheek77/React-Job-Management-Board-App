import React from 'react';
import '../components/JobColumns.css';
import { JobStatus } from './JobStatus';

export const JobColumns = ({ status, imgIcon, tit, job, onDeleteJob, onUpdateJob }) => {
  const columnsFilteredData = job.filter((item) => item.status === status);

  // HANDLER: Crucial step to let elements drop inside this element container block
  const handleDragOver = (e) => {
    e.preventDefault(); 
  };

  // HANDLER: Read the item card ID and issue the column state mutation update call
  const handleDrop = (e) => {
    e.preventDefault();
    const jobIdStr = e.dataTransfer.getData("text/plain");
    if (!jobIdStr) return;

    const jobId = Number(jobIdStr); // Convert string representation back to numeric ID timestamp
    
    // Trigger update handler to reassign this card item to its new landing container column
    onUpdateJob(jobId, { status: status });
  };

  return (
    <section 
      className='columns1'
      onDragOver={handleDragOver} // FIX: Enable entry detection
      onDrop={handleDrop}         // FIX: Capture ID and alter column property
    >
      <h2 className='hdStatus'>{tit}</h2>
      <img className='statusImgClass' src={imgIcon} alt={`${tit} Column Header Visual`} />
      
      <div className="jobItemsListContainer" style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '12px', minHeight: '200px' }}>
        {columnsFilteredData.length > 0 ? (
          columnsFilteredData.map((item) => (
            <JobStatus 
              key={item.id} 
              {...item} 
              onDelete={onDeleteJob} 
              onUpdateJob={onUpdateJob} 
            />
          ))
        ) : (
          <p style={{ fontSize: '13px', color: '#777', fontStyle: 'italic', padding: '40px 0', textAlign: 'center' }}>
            Drop jobs here.
          </p>
        )}
      </div>
    </section>
  );
};
