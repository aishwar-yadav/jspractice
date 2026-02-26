// let el1 = document.createElement("p");
// el1.innerText = "hey, i am red text";
// document.body.append(el1);
// el1.classList.add("red");



// let el2 = document.createElement("h1");
// el2.innerText = "hey, i am blue text";
// document.body.append(el2);

// el2.classList.add("blue");




// let el3 = document.createElement("div");
// document.body.append(el3);
// el3.classList.add("prop");




// let heading = document.createElement("h1");
// heading.innerText = "hey , i am a div";
// el3.append(heading);




// let para = document.createElement("p");
// para.innerText = "hey, i am a p tag jdhbvhsihw en cbsdvcvsdbcsjbc n b cvvjdcbkj  x svcjbjhcjmnx b hsvjcbkicbdvc ";
// el3.append(para);



























// night mode and light mode
    
// let btn1 = document.querySelector("#btn1");
// btn1.onclick =()=>{
//     document.body.style.backgroundColor = "black";
//     document.body.style.color = "white";

// }

// let btn2 = document.querySelector("#btn2");
// btn2.onclick =()=>{
//     document.body.style.backgroundColor = "white";
//     document.body.style.color = "black";
// }







// onmouseenter

// let btn3 = document.querySelector("#btn3");
// btn3.onmouseenter =()=>{
//     document.body.style.backgroundColor = "grey";
// }











































// EVENT LISTNER : We can add multiple properties at a time with the help of event listener.

// let btn4 = document.querySelector("#btn4");

// btn4.addEventListener("click" , ()=>{
//     document.body.style.backgroundColor = "wheat";
// })

// btn4.addEventListener("dblclick" , ()=>{
//     document.body.style.backgroundColor = "pink";
// })











// <!-- this in event listener -->
    //  <!-- When 'this' is used in a callback of even handler or event listener of somwthing. It refers to that something. -->


    // let p = document.querySelector("p");
    // let h1 = document.querySelector('h1');
    // let div = document.querySelector("div");
    // let btn = document.querySelector("button");

    // p.addEventListener("click" ,changeColor);
    // h1.addEventListener("click" ,changeColor);
    // div.addEventListener("click" ,changeColor);
    // btn.addEventListener("click" ,changeColor);


    // function changeColor(){
    //  this.style.backgroundColor = "pink";
    //  console.log(this);
    // }














// keyboard events

// let input = document.querySelector("input");

// input.addEventListener("keypress",()=>{
//     input.style.backgroundColor = "black";
//     input.style.color = "white";
// })









// EVENTS OBJECTS

// let btn = document.querySelector("button");

// btn.addEventListener("click", (event)=>{
//     // console.log(event);
//     // console.log(event.target);
//     // console.log(event.type);
//     // console.log(event.clientX , event.clientY);

// })
















// form events

// let form = document.querySelector("form");

// form.addEventListener("submit" , (event)=>{
//     event.preventDefault();
//     alert("form is submitted");
// })



// exreacting form events

// let form = document.querySelector("form");

// form.addEventListener("submit" , (event)=>{
//     event.preventDefault();
    
// let inp = document.querySelector("input");
// console.log(inp.value);
// });















// // change event

// let input = document.querySelector("input");

// input.addEventListener("input" , ()=>{
//     console.log(input.value);
// })



// // input event 
// let input = document.querySelector("input");

// input.addEventListener("change" , ()=>{
//     console.log(input.value);
// })













// practice questions

// question 1

// let btn5 = document.querySelector("#btn5");
// let div = document.querySelector("div");

// let h1 = document.querySelector("h1");
// btn5.addEventListener("click", ()=>{
//     div.style.backgroundColor = randomColor();
//     h1.innerText = randomColor();
// });




// function randomColor(){
//  let red = Math.floor(Math.random()*255);
//  let green = Math.floor(Math.random()*255);
//  let blue = Math.floor(Math.random()*255);

//  let color = `rgb(${red}, ${green}, ${blue})`;
//  return color;
// }





// question 2

// let input = document.querySelector("input");
// let h1 = document.querySelector("h1");

// input.addEventListener("input" , ()=>{
//     h1.innerText = input.value;
//     console.log(input.value)

// })






