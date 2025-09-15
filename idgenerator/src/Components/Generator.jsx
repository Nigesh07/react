import { useEffect, useState } from "react";

function Generator() {
    const [value, setValue] = useState("");
    const [savevalue1, setSaveValue1] = useState({});

    useEffect(() => {
        localStorage.setItem("val", JSON.stringify(value));
        setSaveValue1(value);
    }, [value]);

    useEffect(() => {
        const saveval = localStorage.getItem("val");
        if (saveval) {
            setSaveValue1(JSON.parse(saveval));
        }
    }, []);

    const handelchange = (e) => {
        setValue({ ...value, [e.target.name]: e.target.value });
    };

    const handelchange1 = (e) => {
        const { name, files } = e.target;
        if (name === "image" && files.length > 0) {
            const file = files[0];
            const imageUrl = URL.createObjectURL(file);
            setValue({ ...value, image: imageUrl });
        } else {
            setValue({ ...value, [name]: e.target.value });
        }
    };

    const onClickbutton = () => {
        setValue({
            name: "",
            roll_no: "",
            dept: "",
            phone_no: "",
            role: "",
            reg_no: "",
            image: "",
            gmail: "",
            addres: ""
        });
        localStorage.removeItem("val");
        setSaveValue1({});
    };

    return (
        <>
         <div id="topic"><h1>Id Generator</h1> </div>
        
         <div id="first">
        <div id="page1">
            <table cellPadding="16">
             <tbody>
             <tr>
            <td>Name:</td>
            <td>
            <input name="name" value={value.name} onChange={handelchange} />
                </td>
               </tr>
                <tr>
                   <td>Roll_No:</td>
                    <td>
                     <input name="roll_no" value={value.roll_no} onChange={handelchange} /> 
                   </td>
                    </tr>
                   <tr>
                                <td>Dept:</td>
                                <td>
                                    <input name="dept" value={value.dept} onChange={handelchange} />
                                </td>
                            </tr>
                            <tr>
                                <td>Phone:</td>
                                <td>
                                    <input
                                        type="number"
                                        name="phone_no"
                                        value={value.phone_no}
                                        onChange={handelchange}
                                        style={{ MozAppearance: "textfield" }}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td>Role:</td>
                                <td>
                                    <input name="role" value={value.role} onChange={handelchange} />
                                </td>
                            </tr>
                            <tr>
                                <td>Reg No:</td>
                                <td>
                                    <input name="reg_no" value={value.reg_no} onChange={handelchange} />
                                </td>
                            </tr>
                            <tr>
                                <td>Email:</td>
                                <td>
                                    <input type="email" name="gmail" value={value.gmail} onChange={handelchange} />
                                </td>
                            </tr>
                            <tr>
                                <td>Addres:</td>
                                <td>
                                    <input type="text" name="addres" value={value.addres} onChange={handelchange} />
                                </td>
                            </tr>
                            <tr>
                                <td>Image:</td>
                                <td>
                                    <input
                                        type="file"
                                        style={{ width: "170px", fontSize: "12px" }}
                                        name="image"
                                        onChange={handelchange1}
                                    />
                                </td>
                            </tr>
                        </tbody>
                    </table>

                    <div id="buttondiv">
                        <button id="button" onClick={onClickbutton} >Reset</button>
                    </div>
                </div>

                <div id="page2">
                    <div id="top">
                        {savevalue1.image ? (
                            <img
                                src={savevalue1.image}
                                alt="Uploaded"
                                style={{ width: "150px", height: "160px", objectFit: "cover" }}
                            />
                        ) : (
                            "picture"
                        )}
                    </div>
                    <div id="middle">
                        <p id="text">{savevalue1.role ? savevalue1.role : "role"}</p>
                        <p id="text">{savevalue1.name ? savevalue1.name : "Name"}</p>
                        <p id="text">{savevalue1.roll_no ? savevalue1.roll_no : "Roll No"}</p>
                        <p id="text">{savevalue1.reg_no ? savevalue1.reg_no : "Registration No"}</p>
                        <p id="text">{savevalue1.dept ? savevalue1.dept : "department"}</p>
                        <p id="text">{savevalue1.phone_no ? savevalue1.phone_no : "Phone"}</p>
                        <p id="text">{savevalue1.addres ? savevalue1.addres : "addres"}</p>
                    </div>
                    <div id="buttom">
                        <p>{savevalue1.gmail ? savevalue1.gmail : "Email"}</p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Generator;
