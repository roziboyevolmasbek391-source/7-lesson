function afterNYears(people) {
    let N = Number(prompt("Necha yil qowmoqcisz"));
    let result = {};

    for (let name in people) {
        result[name] = people[name] + N;
    }

    return result;
}
console.log(afterNYears({
  "Joel" : 32,
  "Fred" : 44,
  "Reginald" : 65,
  "Susan" : 33,
  "Julian" : 13
}));