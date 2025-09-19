/**
 * 
 */



const url='https://jsonplaceholder.typicode.com/users';
// fetch(url)
// .then(response=> response.json())
// .then(data=>console.log(data))

const loadData= async()=>{
    const response=await fetch(url);
    const data=response.json();
    return data;
}






