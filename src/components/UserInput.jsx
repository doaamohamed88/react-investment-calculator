import React, { useState } from "react";

export default function UserInput({ text ,value ,onChange,name}) {
  return (
    <>
    <div >
      <label>{text}</label>
      <input type="number" value={value} name={name} onChange={onChange} />
      </div>
    </>
  );
}
