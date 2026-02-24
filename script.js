function defaultValues(a = 7, b = 42) {
    console.log(a)
    console.log(b)
}


defaultValues() // 7, 42
defaultValues(1) // 1, 42
defaultValues(1, 2) // 1, 2

const testObject = {
    _name: 'John',
    _age: 30,
    _city: 'New York',

    get name() {
        return this._name
    },

    get age() {
        return this._age
    },

    get city() {
        return this._city
    },

    set name(value) {
        this._name = value
    }
}

console.log(testObject.name) // John
console.log(testObject.age) // 30
console.log(testObject.city) // New York

testObject.name = 'Jane'
console.log(testObject.name) // Jane

