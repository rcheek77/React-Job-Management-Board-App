import React from "react";
import "../components/FormButton.css"

export const FormButton =({value, selectCategory, selected})=> {

    const addCSStoButton ={
        ReadEmails:{backgroundColor: "orange"},
        WebParsing:{backgroundColor: "hotpink"},
        SendEmails:{backgroundColor: "yellow"},
        default: {backgroundColor: "white"}
    }


    return (
        <div>
            <button type="button" style={selected ? addCSStoButton[value] : value.default} className="tag" onClick={()=>selectCategory(value)}>{value}</button>
        </div>
    )
}