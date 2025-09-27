function getApi(){
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            var result = this.responseText;
            var mohamed = JSON.parse(result);
            var ali = mohamed.products;
            var myText = "";
            for(var i=0; i<ali.length; i++){
                var cartoona = `
                <div class="col-md-4 text-center mb-5">
                    <img src="${ali[i].images[0]}" class="w-100" style="height:300px">
                    <h4>${ali[i].title}</h4>
                    <h6>${ali[i].category}</h6>
                    <h6>${ali[i].rating}</h6>
                    <h6>${ali[i].price}</h6>
                </div>
                `;
            myText = myText + cartoona;
            }
            document.querySelector(".test").innerHTML = myText;
        }
    };
    xhttp.open("GET", "https://dummyjson.com/products", true);
    xhttp.send();
}
getApi();         