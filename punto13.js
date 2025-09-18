const profile = {
    name: "Jhojan",
    lastname: "Espinosa",
    age: 18,
    country : "Colombia",
}
let json = JSON.stringify(profile);
console.log(json);

localStorage.setItem("profile", json);

let obj = JSON.parse(json);
console.log(obj);

