fetch("/db.json").then(response => response.json()).then(data => {
    console.log(data);
    const {products} = data;
    console.log(products[0]);
    console.log(products[1].image);

    // document.querySelector(".dir").setAttribute("src", products[23].image);
    const bod = document.body;
    products.forEach(product => {
        let tx = document.createElement("div");
        // img.src = product.image;
        tx.append(product.name)
        bod.append(tx);

        let img = document.createElement("img");
        img.src = product.image;
        bod.append(img);
    });
});