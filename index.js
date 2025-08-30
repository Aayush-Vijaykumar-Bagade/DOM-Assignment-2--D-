let RootE1= document.getElementById("root");



function addheading(){

 let headingE1=document.createElement("h3");
headingE1.textContent="dynamically Heading created ";
headingE1.style.color="red";
headingE1.style.textAlign="center";
RootE1.appendChild(headingE1);
headingE1.id='myheading';

}

function removeheading(){

    headingE1=document.getElementById("myheading");
RootE1.removeChild(headingE1); 



}