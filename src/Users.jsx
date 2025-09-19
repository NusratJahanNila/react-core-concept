import { use } from "react"

export default function Users({fetchUser}){
    const userContent=use(fetchUser);
    console.log(userContent);
    return(
        <div className="user">
            <h2>Users: {userContent.length}</h2>
        </div>
    )
}