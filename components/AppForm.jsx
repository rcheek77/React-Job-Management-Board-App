import React, { useState } from "react";
import { FormButton } from "./FormButtons";

export const AppForm = ({setJobs}) => {                  // this gets imported in Header.js, not App.js

    const [activityFormData, setActivityFormData] = useState({
        activity:"",
        status: "To Start",
        category:[]
})

const callFunctionForm=(e)=>{
   const name=e.target.name;
    const value=e.target.value;
    setActivityFormData(ini => {
        return{...ini, [name]:value}
    })
}

const CallSubmitForm=(e)=>{
    e.preventDefault();
    console.log(activityFormData)
    setJobs(prev => {
        return[...prev, activityFormData]
    })
};

const validateCategory=(cat)=> {
    return activityFormData.category.some(item=> item===cat)
}


const selectCategory =(cat)=> {
    if (activityFormData.category.some(item => item===cat)) {
        const filtercategory = activityFormData.category.filter(item => item!== cat)
        setActivityFormData(prev=> {
            return{...prev, category:filtercategory}
        })
    }
    else {
        setActivityFormData(prev=> {
            return{...prev, category:[...prev.category, cat]}
        })
    }
}


     return (
    

    <div className="formheader">
        <form onSubmit={CallSubmitForm}>
            <input name="activity" type="text" className="bot_in" placeholder="Enter the job"/>
            
            <div className="formdetails">
                <div className="bottomline">
                    <FormButton value="ReadEmails" selectCategory={selectCategory} selected={validateCategory("ReadEmails")} />
                    <FormButton value="WebParsing" selectCategory={selectCategory} selected={validateCategory("WebParsing")}/>
                    <FormButton value="SendEmails" selectCategory={selectCategory} selected={validateCategory("SendEmails")}/>
                </div>

                <div>
                    <select className="jobStatus">
                        <option value="start">Start Process</option>
                        <option value="stopped">Stop Process</option>
                        <option value="completed">Completed</option>
                    </select>
                    <button type="submit" className="submitdata">Add Jobs</button>

                </div>
            </div>

            
        </form>

       
    </div>

)
}