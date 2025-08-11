// objects

// string, number, array, boolean, OBJECT.

// Array er en samling av key/value pairs
const myArray = ["Ola" , "Hansen", 24, ["TV", "Cycling", "Coding"]];

// Object er en samling av key/value pairs

const user = {
        firstName: "Ola", 
        lastName: "Hansen", 
        age: 24, 
        hobbies: ["TV", "Cycling", "Coding"], 
        address: { 
            streetName: "solskinnsgaten", 
            streetNumber: 13, 
            postCode: 4013,
    }, 
    fullName: function () { 
        return `${this.firstName} ${this.lastName}`;
    }
};

console.log(user.age);

const people = [
  {
    name: "Thomas",
    male: true,
    age: 23,
    hobbies: ["cycling", "football", "pool"],
  },
  {
    name: "Susan",
    male: false,
    age: 26,
    hobbies: ["jogging", "travelling", "dancing"],
  },
  {
    name: "Monica",
    male: false,
    age: 21,
    hobbies: ["skateboarding", "guitar", "concerts"],
  },
  {
    name: "Avery",
    male: true,
    age: 28,
    hobbies: ["coding", "games", "memes"],
  },
  {
    name: "Phillip",
    male: true,
    age: 24,
    hobbies: ["boxing", "wrestling", "mma"],
  },
{
    name: "Otto",
    male: true,
    age: 36,
    hobbies: ["movies", "cinema", "music"],
  },
{
    name: "Annabelle",
    male: false,
    age: 30,
    hobbies: ["makeup", "fashion", "shopping"],
  },
{
    name: "Cathy",
    male: false,
    age: 18,
    hobbies: ["design", "drawing", "css"],
  }
];

for (let i = 0; i < people.length; i++) {
    console.log(people[i].hobbies);
}

user.email = "ola.hansen@gamil.com";

console.log(user);




// for (let i = 0; i < people.length; i++) {
//     console.log(people[i].hobbies);
// }

// For hver person i people WebGLVertexArrayObject, log en setnign som
// "Otto" is a 36 year old man/woman who likes cinema
// among other things

// Eksempel for (let person of people) {
    // console.log(
    //     `${person.name} is a ${person.age} year old ${person.male ? "man" : "woman"} who likes ${
    //         person.hobbies[Math.floor(Math.random() * person.hobbies.length)]
    //     } among other things.`
    // );
    // }

// for (let person of people) {
//     console.log(
//         `${person.name} is a ${person.age} year old ${person.male ? "man" : "woman"} who likes ${
//             person.hobbies[Math.floor(Math.random() * person.hobbies.length)]
//         } among other things.`
//     );
//     }
// Et annet eksempel


//     function getRandomIndex(arr) {
//   return arr[Math.floor(Math.random() * arr.length)];
// }

// for (let person of people) {
//   console.log(
//     `${person.name} is a ${person.age} year old ${
//       person.male ? "man" : "woman"
//     } who likes ${getRandomIndex(person.hobbies)} among other things.`
//   );
// }

// let combinedAge = 0
// for (let i = 0; i < people.length; i++) {
//     combinedAge += people[i].age
// }
// console.log(combinedAge);

// isCool = true/false

for (let i = 0; i < people.length; i++) {
    people[i].isCool = Math.random() < 0.5
}

console.log(people);

// Lag en liste med all hobbiene til personer som er 24 + år gamle.



// legg til 1 til alle sin alder



// lag et nytt array som inneholder kvinner



// finn ut hvilken person som har flest bokstaver i 
// hobbyen sine.