let myProfile = {
    name: "Abiodun",
    age: 33,
    country: "Nigeria",
    hobby: "Coding"
};

function  displayProfile(person) {
    console.log(`${person.name} is ${person.age}years old. She lives in ${person.country}, and enjoys ${person.hobby}`);   
};
displayProfile(myProfile)