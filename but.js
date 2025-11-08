const radiusInput = document.getElementById("radiusInput");
const calcButton = document.getElementById("calcButton");
const outputContainer = document.getElementById("output");

console.log(radiusInput);

calcButton.addEventListener('click', handleClick);

function handleClick(){
  

        outputContainer.innerText = 2 * 3.14 * raidusInput.value ;
    

}
