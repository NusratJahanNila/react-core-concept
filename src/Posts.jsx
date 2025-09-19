import { use } from "react"

export default function Posts({fetchPosts}){
    const posts=use(fetchPosts)
    console.log(posts)
    return(
        <div className="user">
            <h2>Posts:{posts.length} </h2>
        </div>
    )
}