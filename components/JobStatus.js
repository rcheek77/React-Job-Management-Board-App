import React from "react";
import { FormButton } from "./FormButtons";
import deleteIcon from '../images/delete.png'
import '../components/JobStatus.css'

export const JobStatus=()=> {
    return(
        <article className="jobStateArt">
            <p className="textArticle">Lorem Ipsum text</p>
            <div className="jobBox">
                <div className="jobStateBox">
                    <FormButton value='Parse Emails'/>
                    <FormButton value='SAP Extraction'/>
                </div>

                <div className="jobDelete">
                    <img src={deleteIcon} className="deletingImg" alt="delete"></img>
                </div>

            </div>
        </article>
    )
}