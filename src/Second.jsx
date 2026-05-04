import React from "react";


// fetch the data from the api : https://jsonplaceholder.typicode.com/users and display the following details for each user : name,website.

function Second() {
    const [users, setUsers] = React.useState([]);   

    React.useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((response) => response.json())
            .then((data) => setUsers(data))
            .catch((error) => console.error("Error fetching users:", error));
    }, []);

    return (
        <div>
            <h1>Users List</h1>
            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        <strong>Name:</strong> {user.name} <br />
                        <strong>Website:</strong> {user.website}
                    </li>

                ))}
            </ul>
        </div>
    );
}

export default Second;


    
  

