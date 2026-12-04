function total(){
    let sum = 0;
    let prices = document.querySelectorAll(".price");
    prices.forEach(function(item){
        sum = sum + Number(item.innerText);
    });
    document.getElementById("result").innerText= "total price = " + sum + " LE.";
}