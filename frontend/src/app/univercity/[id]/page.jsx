"use client";
import React, { useState } from "react";
import { useParams } from "next/navigation";

const uni = [
  { id: 1, name: "MalaysiaUniversity", country: "Malaysia" },
  { id: 2, name: "UKUniversity", country: "United Kingdom" },
  { id: 3, name: "MoratuwaUniversity", country: "Sri Lanka" },
];


export default function PageClient() {
  const params = useParams(); // available in client components
  const id = params?.id;
  
  const [input, setInput] = useState("");

  const handleClick = () => {
    alert("hello world");
  };

  const handleChange = (e) => {
    setInput(e.target.value);
  };

  const selectedUni = uni.find((u) => u.id === Number(id));

  if (!selectedUni) return <div>University not found — params: {JSON.stringify(params)}</div>;

  return (
    <>
    
     <div className="p-8">
      <h1 className="text-2xl font-bold mb-3">{selectedUni.name}</h1>
      <p>Country: <span className="font-semibold">{selectedUni.country}</span></p>

    </div>

<input type = "text" onChange={handleChange}/> 
    <button onClick={handleClick}>
        click here
      </button>
      <p>Value is : {input}</p>

{input == "uthpala" && <div>
        <h1>paragraph</h1>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eius nesciunt ratione, illum alias quos labore modi sit atque voluptatem dolore magni iste nihil repellendus qui inventore, neque, ad ut quaerat?</p>

      </div>}
      
    </>
   
  );
}

