let us = [];

for (let i = 0; i < Infinity; i++) {
  
    let input = prompt("Введите команду (например: add, Ivan):");

    if (input === null || input === "stop") {
        break;
    }


    let nr = input.split(",");
    
    let command = nr[0].trim(); 
    let name = nr[1] ? nr[1].trim() : "";

    if (command === "add") {       
        if (name !== "") {
            us.push(name);
        }
    } else if (command === "del") {
        let index = us.indexOf(name);
        if (index !== -1) {
            us.splice(index, 1);
        }
    }
   
    console.log(us);
}

console.log("Финальный список:", us);