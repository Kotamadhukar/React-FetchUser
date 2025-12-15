
import React, {useEffect, useState} from 'react'

const Dashboard = () => {

    let[state, setState] = useState([])

    useEffect(() => {
        window.fetch("https://api.github.com/users")
        .then((res) => res.json())
        .then((data) => {
        console.log(data)
        setState(data)
    })
}, [])

  return (
    <div>
        <table border="5px solid">
            <thead>
                <tr>
                    <th>id</th>
                    <th>name</th>
                    <th>image</th>
                </tr>
            </thead>

            <tbody>
                {
                    state.map((value) => {
                        return (
                            <tr key={value.id}>
                                <td>{value.id}</td>
                                <td>{value.login}</td>
                                <td> <img src={value.avatar_url} height="400" width="400" /> </td>

                            </tr>
                        )
                    })
                }
            </tbody>
        </table>
    </div>
  )
}

export default Dashboard