let user = {
    name: "Alice",
    age: 45,
    retirementAge: 65
};

function yearsUntilRetirement(user) {
    return user.retirementAge - user.age;
}

console.log(`${user.name} nin pensiyayaya qalmasına ${yearsUntilRetirement(user)} il qalıb.`);