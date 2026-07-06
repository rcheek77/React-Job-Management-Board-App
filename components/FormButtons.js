import React from 'react'; 
import '../components/FormButton.css'; 

export const FormButton = ({value, selectCategory, selected}) => { 
  const addCSStoButton={
    ReadEmails: {backgroundColor: "orange"},
    SendEmails: {backgroundColor: "yellow"},
    WebParsing: {backgroundColor: "blue"},
    default: {backgroundColor: "white"}
  }

  return ( 
    <div> 
      <button type="button" 
      style={selected ?  addCSStoButton[value] : value.default}
      className="tag" 
      onClick={ ()=> selectCategory(value) }>{value}</button> 
                                {/* pass value as an argument above to call function only once */}
    </div> 
  ); 
};
