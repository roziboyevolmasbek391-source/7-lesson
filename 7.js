function checkTitle(str){
    let words = str.split(" ");
    for (let i = 0; i < words.length; i++){
        let first = words[i][0];
        if (first !== first.toUpperCase()){
            return false;
        }
    }
    return true;
}

console.log(checkTitle("A Mind Boggling Achievement"))
console.log(checkTitle("A Simple Java Script Program!"))
console.log(checkTitle("Water is transparent"))