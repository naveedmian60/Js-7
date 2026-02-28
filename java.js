    const input = document.getElementById("inputText");
    const output = document.getElementById("output");

    let cities = ["Faisalabad","Lahore","Karachi","Islamabad","Burewala","Sheikhupura","Kashmir"];

    function simpleAlert(){
      alert("Welcome to Arrays Assignment!");
    }

    function printName(){
      output.innerText = "My Name is Naveed Ahmad";
    }

    function printCities(){
      output.innerText = cities.join(", ");
    }

    function addCity(){
      let city = prompt("Enter your city:");
      if(city){
        cities.push(city);
        output.innerText = city + " added in list.";
      }
    }

    function generateTable(){
      let table = "";
      for(let i=0;i<cities.length;i++){
        table += (i+1)+") "+cities[i]+"\n";
      }
      output.innerText = table;
    }

    function clearInput(){ input.value=""; }
    function clearOutput(){ output.innerText=""; }