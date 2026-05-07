// Problem 1:
const filterEvenNumbers = (arr:number[]):number[]=>{
     const evenNumver:number[] = []
     arr.forEach((num) => {
        if(num % 2 === 0){
            evenNumver.push(num)
        }            
     })
     return evenNumver;
     
     
}
filterEvenNumbers([]);
// Problem 2:
const reverseString = (params:string):string=>{
    const reverseValue= params.split('').reverse().join('');
    return reverseValue;
}
reverseString("")
// Problem 3:
type StringOrNumber = string | number

const checkType = (param: StringOrNumber)=>{
    if (typeof param === "string") {
        return "String"
    }else if(typeof param=== "number"){
        return "Number"
    }
}
checkType(11)
// Problem 4:
const user = { id: 1, name: "John Doe", age: 21 };
const getProperty = <T,P extends keyof T>(obj: T, keyName: P):T[P]=>{
   
    return obj[keyName];
}

getProperty(user, "name")

// Problem 5:
interface Book {
    title: string,
    author: string,
    publishedYear: number
}

const toggleReadStatus = (param: Book): Book & {isRead : boolean}=>{
    return {...param, isRead: true}
}

const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };
toggleReadStatus(myBook)

// Problem 6:

class Person {
    name : string;
    age: number;
    constructor(name: string, age: number){
        this.name = name;
        this.age = age
    }
    print(){
        console.log(`Hi , This is ${this.name} and I'm ${this.age} years old .`);
        
    }
}



class Student extends Person {
    grade: string
    constructor(name: string, age: number,grade: string){
        super(name,age)
        this.grade = grade
    }
    getDetails(){
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
}

const person1 = new Student("Subrota", 26, "A");
person1.getDetails()

// Problem 7:
const getIntersection = (arr1: number[], arr2: number[])=>{
    return arr1.filter((item) => arr2.includes(item));
}

getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7])
