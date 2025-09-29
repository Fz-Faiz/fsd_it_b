const url = "https://api.github.com/users/Fz-Faiz"
const pr = fetch(url);

pr.then(function(response) {
    return  response.json();
}).then((data)=>{
    console.log(data);
})