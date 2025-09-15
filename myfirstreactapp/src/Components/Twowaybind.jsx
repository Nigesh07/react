import { useEffect, useState } from "react";

function Twowaybind(){

    const[name, setName] = useState("");

    const handleChange = (e) =>{
        setName(e.target.value)
    }

    useEffect(() => {
        console.log("Name updated:", name);
    }, [name]);

    return(
        <>
            <input
                type="text"
                placeholder="Enter Name"
                value={name}
                onChange={handleChange}
            />
            <h2>{name}</h2>
        </>
    )
}

export default Twowaybind;