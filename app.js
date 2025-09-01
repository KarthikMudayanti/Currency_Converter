const BASE_URL = "https://2024-03-06.currency-api.pages.dev/v1/currencies";
const dropdwons = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

window.addEventListener("load", ()=>{
    
    updateExchangeRate();

})

for (let select of dropdwons) {

    for (let currencycode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currencycode;
        newOption.value = currencycode;
        if (select.name === "from" && currencycode === "USD") {
             newOption.selected = "selected";             
        } else if(select.name === "to" && currencycode === "INR") {
            
            newOption.selected = "selected"; 
        }
        select.append(newOption);
        
    }
    select.addEventListener("change", (evt)=>{
        updateFlag(evt.target)
    })
}

const updateFlag = (element)=>{
    let currencycode = element.value;
     let countryCode = countryList[currencycode];
     let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
     let img = element.parentElement.querySelector("img");
     img.src = newSrc;

}



btn.addEventListener("click", (evt)=>{
   evt.preventDefault();
   updateExchangeRate();


 });


 const updateExchangeRate = async ()=>{
    let amount = document.querySelector(".amount input");
   let amtVal = amount.value;
   if (amtVal === "" || amtVal <1 || isNaN(amtVal)){
    amtVal = 1;
    amount.value = "1";

   }
   console.log(fromCurr.value, toCurr.value);

   const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;

    let response = await fetch(URL);
    let data = await response.json();

let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

let convertedAmount = amtVal * rate;

msg.innerText = (`${amtVal} ${fromCurr.value} = ${convertedAmount} ${toCurr.value}`);
 }