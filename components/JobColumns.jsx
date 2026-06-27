import React from "react";
import "../components/JobColumns.css"
import { JobStatus } from "./JobStatus";

export const JobColumns = ({status, imgIcon}) => {
    return (
        <section className='columns1'>
            <h2 className = 'headingStatus'>{status}</h2>
            <img class="statusImgCs" src={imgIcon} alt=""></img>

            <JobStatus/>
            
        </section>
    )
}