
function rand(a,b){
    return Math.floor(Math.random() * (Math.max(a,b) - Math.min(a,b) + 1)) + Math.min(a,b);
}
function clik(){
    if (iinput() == ""){
        document.getElementById("za").value = "Please enter a number";
    }
    else if (parseInt(iinput(),10) < 1 || parseInt(iinput(),10) > 100){
        document.getElementById("za").value = "Enter a number between 1 and 100.";
    }
    else if (z <= 9){
        z = z + 1;
        if (x == parseInt(iinput(),10)) {
            document.getElementById("za").value = "Correct! You got it in " + z;
            b = 100;
        }
        else if(x < parseInt(iinput(),10)){
            document.getElementById("za").value = "Too high!\n";
            document.getElementById("za").value += k;
            g.push(parseInt(iinput(),10))
            for(let i = 0; i < g.length;i+=1){
                document.getElementById("za").value += g[i] +",";
            }
            if (z == 10){
                document.getElementById("za").value = "Game over! The number was " + x;
                b = 100;
                // window.location.reload();
            }
        }
        else{
            document.getElementById("za").value = "Too low!\n";
            document.getElementById("za").value += k;
            g.push(parseInt(iinput(),10))
            for(let i = 0; i < g.length;i+=1){
                document.getElementById("za").value += g[i] + ",";
            }
            if (z == 10){
                document.getElementById("za").value = "Game over! The number was " + x;
                b = 100;
                // window.location.reload();
            }
        }
        document.getElementById("randd").textContent = z;
        document.getElementById("lft").textContent = 10-z;
    }
    if (b == 100){
        document.getElementById("again").hidden = false;
        document.getElementById("guess").disabled = true;
        document.getElementById("check").disabled = true;
    }
}
function iinput() {
    const iin = document.getElementById("guess");
    const iiin = iin.value;
    return iiin;
}
const x = rand(1,100);
let z = 0;
let g = [];
let k = "Your Past Guess:"
let b = -1;
const button = document.getElementById("check");
document.getElementById("randd").textContent = z;
document.getElementById("lft").textContent = 10-z;
document.getElementById("za").value = "Start The game";
button.addEventListener("click", function() {
    if (iinput() == ""){
        document.getElementById("za").value = "Please enter a number";
    }
    else if (parseInt(iinput(),10) < 1 || parseInt(iinput(),10) > 100){
        document.getElementById("za").value = "Enter a number between 1 and 100.";
    }
    else if (z <= 9){
        z = z + 1;
        if (x == parseInt(iinput(),10)) {
            document.getElementById("za").value = "Correct! You got it in " + z;
            b = 100;
        }
        else if(x < parseInt(iinput(),10)){
            document.getElementById("za").value = "Too high!\n";
            document.getElementById("za").value += k;
            g.push(parseInt(iinput(),10))
            for(let i = 0; i < g.length;i+=1){
                document.getElementById("za").value += g[i] +",";
            }
            if (z == 10){
                document.getElementById("za").value = "Game over! The number was " + x;
                b = 100;
                // window.location.reload();
            }
        }
        else{
            document.getElementById("za").value = "Too low!\n";
            document.getElementById("za").value += k;
            g.push(parseInt(iinput(),10))
            for(let i = 0; i < g.length;i+=1){
                document.getElementById("za").value += g[i] + ",";
            }
            if (z == 10){
                document.getElementById("za").value = "Game over! The number was " + x;
                b = 100;
                // window.location.reload();
            }
        }
        document.getElementById("randd").textContent = z;
        document.getElementById("lft").textContent = 10-z;
    }
    if (b == 100){
        document.getElementById("agn").hidden = false;
        document.getElementById("guess").disabled = true;
        document.getElementById("check").disabled = true;
    }
    // else if (y > x) {
    //     alert("Too high!");
    // }
    // else if(y < x) {
    //     alert("Too low!");
    // }
});
const agan = document.getElementById("agn");
agan.addEventListener("click",function() {
    alert("GFD")
    x = rand(1,100)
    z = 0;
    g = [];
    b = -1;
    document.getElementById("randd").textContent = z;
    document.getElementById("lft").textContent = 10-z;
    agan.hidden = true;
    document.getElementById("guess").disabled = false;
    document.getElementById("check").disabled = false;
});
