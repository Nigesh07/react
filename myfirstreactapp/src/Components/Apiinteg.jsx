import { useState, useEffect } from "react";
import load from "../assets/Loading_icon.gif";
import axios from "axios";

function Apiinteg() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/users")
            .then(response => {
                setUsers(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error value " + error);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <img src={load} alt="Loading..." />;
    }

    return (
        <div>
            {users.map(user => (
                <li key={user.id}>
                    <p>{user.name} - {user.email} - {user.address.city}</p>
                </li>
            ))}
        </div>
    );
}

export default Apiinteg;
