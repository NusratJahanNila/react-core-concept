export default function Friend({friend}){
    const {id,name,username,email,address}=friend;
    return(
        <div className="user">
            <h4>Name: {name}</h4>
            <h4>Email: {email}</h4>
            <h4>Address: {address.city}</h4>
        </div>
    )
}