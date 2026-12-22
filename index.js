/* 
1. Use the inquirer npm package to get user input.
2. Use the qr-image npm package to turn the user entered URL into a QR code image.
3. Create a txt file to save the user input using the native fs node module.
*/




/*
:DOM stands for Document Object Model.

:When the browser loads your HTML, it creates a tree-like representation of all the HTML elements. 
JavaScript can access and modify these elements.

:getElementById()-	Select element using ID
querySelector()-	Select first matching CSS selector
querySelectorAll()-	Select all matching elements
createElement()-	Create a new HTML element
appendChild()-	Add an element inside another
remove()-	Remove an element
addEventListener()-	Listen for events

:querySelector() uses CSS selector syntax:
- #qrText → ID
- .container → Class
- input → Element

:- input.value → Gets the value entered by the user.
- input.innerHTML → Gets or sets HTML content inside an element.
- input.textContent → Gets or sets text content.
- input.value = "" → Clears an input field.


*/

/*
import inquirer from "inquirer";
import qr from "qr-image";
import fs from "fs";

inquirer
  .prompt([{
    message:"Enter the URL:",
    name:"URL",
  }])
  .then((answers) => {
    const url= answers.URL;
    var qr_svg = qr.image(url);
    qr_svg.pipe(require('fs').createWriteStream('generated_qr.png'));

    fs.writeFile("URL.txt",url,(err) => {
      if (err) throw err;
      console.log("File is saved")
    });
 
  })
  .catch((error) => {
    if (error.isTtyError) {
      // Prompt couldn't be rendered in the current environment
    } else {
      // Something else went wrong
    }
  });
*/

const form= document.getElementById("qrForm");

const input= document.getElementById("qrText");

const result=document.getElementById("qrResult");

const downloadBtn=document.getElementById("downloadBtn");


/*Using form has advantages like-
- It can detect submission when the user clicks the button.
- It can also detect submission when the user presses Enter.
- It supports built-in HTML validation, such as required.

addEventListner-Whenever a particular event happens on this element, execute this function
*/

let qrObjectUrl = null;

form.addEventListener("submit",async function(event){
  //"submit"- Event we want to detect,function(event)-Function that executes when the event occurs.
  //here- event- is parameter name chosem by us.
  
  event.preventDefault();
  // preventDefault=
  // Submitting an HTML form can reload the page or navigate somewhere.
  // We prevent that because we want JavaScript to handle the submission without refreshing the webpage.

  const userText = input.value.trim();
  //trim()-built-in JavaScript string method. It removes unnecessary whitespace from the beginning and end of a string.

  if(userText === ""){
    alert("Please enter some text or URL!");
    return;
  }

  //result.textContent="You entered: "+userText;
  //result.textContent allows us to change the text inside that HTML element stored in variable result.
  //There is diff in thextContent and innerHTML
  //InnerHtml read the text as Markup, like "<h1>H</h1> as H and not whole i.e under """

  try{
    const response = await fetch(
      "http://localhost:3000/generate",
      {
        method:"POST",

        headers: {
          "Content-Type":"application/json"
        },

        body: JSON.stringify({
          text: userText
        })
      }
    );

    if(!response.ok){
      const errorMessage = await response.text();

      throw new Error(
        `Server Error #${response.status}: ${errorMessage}`
    );
    }

    //Convert response into an image bolb
    const imageBlob= await response.blob();

    // if(qrObjectUrl){
    //   URL.revokeObjectURL(qrObjectUrl);
    // }

    qrObjectUrl= URL.createObjectURL(imageBlob);

    //Display QR code
    result.replaceChildren();

    const img=document.createElement("img");

    img.src=qrObjectUrl;
    img.alt="Generated QR code";
    img.width=200;

    result.appendChild(img);

    downloadBtn.disabled=false;

  }

  catch(error){
    console.error("Qr error is there:",error);
    alert(error.message);
  }
});

//Download QR code
downloadBtn.addEventListener("click",function(){
  if(!qrObjectUrl) return;

  const link=document.createElement("a");

  link.href=qrObjectUrl;
  link.download="generated_qr.png";

  link.click();
});