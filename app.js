const BASE_url="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdownSelcts=document.querySelectorAll(".dropdown select");

const btn=document.querySelector("form button");

const  fromcurr=document.querySelector(".from select");
const tocurr=document.querySelector(".to select");

// final message div
const finalmsg=document.querySelector(".finalmsg");

const swap=document.querySelector(".dropdown .fa-arrow-right-arrow-left");

//1st part->to select all the country codes from code.js file

for( let select of dropdownSelcts){
    for(currcode in countryList){
        let option=document.createElement("option");
     
       option.value=currcode;
       option.innerText=currcode;

       if(select.name==="from" && currcode==="USD"){
        option.selected="selected";   
       }
       if(select.name==="to" && currcode==="INR"){  
        option.selected="selected";
       }

        select.append(option);
    }

    //2nd part-> to update flag when we change the option in select box
    select.addEventListener("change",(evt)=>{
        UpdateFlag(evt.target);

    });
}

    const UpdateFlag=(element)=>{
       let countrycode=countryList[element.value];
        let newsrc=`https://flagsapi.com/${countrycode}/flat/64.png`;
        let img=element.parentElement.querySelector("img");
        img.src=newsrc;
    }


    //3rd part-> when we click on the button
  btn.addEventListener("click",async(e)=>{
    e.preventDefault();
   let amount=document.querySelector(".amount input");
   let amtval=amount.value;

   if(amtval===""||amtval==="0"){
   amount.value="1";
    amtval=1;
 }
//   console.log(fromcurr.value,tocurr.value)

   // fetch exchange rate and show the final message
   const URL=`${BASE_url}/${fromcurr.value.toLowerCase()}.json`;
   let response=await fetch(URL);
   let data=await response.json();
   console.log(data);
    let rate=data[fromcurr.value.toLowerCase()][tocurr.value.toLowerCase()];
    console.log(rate);

    let finalamt=amtval*rate;

    finalmsg.innerText=`${amtval} ${fromcurr.value} = ${finalamt} ${tocurr.value}`;

});

btn.addEventListener("click",(evt)=>{

    if(fromcurr.value===tocurr.value){
        alert("Both currency are same");
        return;
    }


});

swap.addEventListener("click",()=>{
    
        let temp=fromcurr.value;
        fromcurr.value=tocurr.value;
        tocurr.value=temp;

        UpdateFlag(fromcurr);
        UpdateFlag(tocurr);
        
     
    }
);
