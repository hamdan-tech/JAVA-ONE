let array = [
  "junk", "crew", "tools", "error", "fuel", "noise",
  "food", "broken panel", "water", "trash", "supplies",
  "oxygen", "spare parts", "debris", "lab equipment"
];


let fixedStation = array.slice(1, 10);

array.shift();

array.splice(2, 1);

array.splice(3, 1);

array.splice(4, 1);

fixedStation.pop();

fixedStation.unshift("crew");

fixedStation.splice(3, 1);      
fixedStation.splice(2, 0, "fuel"); 

fixedStation.push("supplies");
fixedStation.push("oxygen");

console.log(fixedStation);
