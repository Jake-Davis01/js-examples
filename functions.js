function farewell(name) {
    //return "Goodbye forever, " + name;
    return `Goodbye forever, ${name}`;
}

const farewell2 = (name) => {
    return "Goodbye forever 2, " + name;
}
console.log(farewell("Jim"));
console.log(farewell2("Bob"));



function countdown(start, stop, final = "Blastoff!!") {
    for (let i = start; i > stop; i--) {
        console.log(i);
    }
    console.log(final);
}


countdown(10, 5);