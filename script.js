/* const container=document.querySelector('.container');
let innerContainer=container.innerHTML;
innerContainer=document.createElement('div'); // creating Div inside container 
innerContainer.classList.add('card');   // adding class into div
const div = document.querySelector('.card');
div.innerHTML=`
            <ul>
                <li>HELLO</li>
                <li>ADDRESS</li>
                <li>NUMBER</li>
            </ul>
            <button class="delete-btn">Remove</button>
`;

 */
const fetchData= async (id) => {
    const getData= await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await getData.json();
    return data;
  
 }

fetchData().then(
    (data)=>{
                data.forEach( (n , index ) => {

        const container=document.querySelector('.container');
        let innerContainer=container.innerHTML;
        innerContainer=document.createElement('div'); 
        container.append(innerContainer); 
        innerContainer.classList.add('card');   
        const div = document.querySelectorAll('.card'); 
        const array_div=[...div]; 
        console.log(data.length)

        array_div.forEach( (n , index2) => {
         return   ( array_div[index2].innerHTML=`
            <ul>
                <li>${data[index2].id}</li>
                <li>${data[index2].title}</li>
                <li>${data[index2].body}</li>
            </ul>
            <button class="delete-btn" onclick='remove(${data[index2].id})'>Remove</button>
`

    )}) })});


    async function remove(id)
    {
        try {
            const response=await fetch(`https://jsonplaceholder.typicode.com/posts/${id}` , {
                method:'DELETE'
            })
            const data=await response.json();
            console.log(`data: ${data}`)
            
        } catch (error) {
            console.log(`error: ${error}`)
            
        }
        
    }