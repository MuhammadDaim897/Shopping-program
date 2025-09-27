var userInput = +prompt("Enter your Selection\n1)Laptop \n2)Ac \n3)Computer");
// loop
// price
if (userInput == 1 || userInput == 2 || userInput == 3) {
  var item; //global
  var price;
  var image;

  var username = prompt("Enter Your name");

  if (username != "" && isNaN(username)) {
    if (userInput == 1) {
      item = "Laptop";
      price = 10000;
      image="https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bGFwdG9wJTIwY29tcHV0ZXJ8ZW58MHx8MHx8fDA%3D"
    } else if (userInput == 2) {
      item = "AC";
      price = 15000;
      image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJmFladP639ZXmo-nXPP-35mYBZgn8rfMiRA&s"
    } else if (userInput == 3) {
      item = "Computer";
      price = 5000;
      image="https://images.unsplash.com/photo-1614624532983-4ce03382d63d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZGVza3RvcCUyMGNvbXB1dGVyfGVufDB8fDB8fHww"
    }

    var qunantity = +prompt("Select Quantity of  " + item + "   buy ");
    // ===
    if (qunantity != "" && !isNaN(qunantity)) {
      var total = qunantity * price;
      var discount = 0;
      var subtotal = 0;

      if (total > 100000) {
        discount = total * 0.2;
      } else if (total > 50000 && total < 100000) {
        discount = total * 0.1;
      } else {
        discount = 0;
      }

      if (discount > 0) {
        subtotal = total - discount; 
      } else {
        subtotal = total; //10=100
      }

      // document.writeln("Your Order is Submit<br>");
      // document.writeln("You buy " + qunantity + "  items of " + item);
      // template lieteral
      if (subtotal == total) {
        document.writeln(`
      <div class='container'>
        <div class='row'>
          <div class='col col-lg-12 col-md-12 col-sm-12 col-12  text-center'>
            <div class="card" >
              <div class="card-body">
               <img src=${image} class="card-img-top" alt="...">
                <h1 class="card-title">SHOPING DETAILS</h1>
                <h1>username ${username}</h1>

                <h1 class="card-title">your order is submit</h1>
                <h3> you buy ${qunantity} item of ${item}</h3>
                <h4>your order price is ${total}</h4>
                <p class="card-text">thanks for shopping </p>
                <a href="#" class="btn btn-primary">Go somewhere</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      `);
      } else {
        document.writeln(`
        <div class='container'>
        <div class='row'>
          <div class='col col-lg-12 col-md-12 col-sm-12 col-12 text-center'>
            <div class="card" >
              <div class="card-body">
               <img src=${image} class="card-img-top" alt="...">
                <h1 class="card-title" style='color:red'>SHOPING DETAILS</h1>
                <h1 class="card-title">your order is submit</h1>
               <h1>username ${username}</h1>
                <h3> you buy ${qunantity} item of ${item}</h3>
                <h4>your order price is ${total}</h4>
                <h3>Discount : ${discount}</h3>
                <h4>your pay only  ${subtotal}</h4>
                <p class="card-text">thanks for shopping </p>
                <a href="#" class="btn btn-primary">Go somewhere</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      `);
        // document.writeln("<br>Your total bill is" + total);
        // document.writeln("<br>discount : " + discount);
        // document.writeln("<br>you pay only " + subtotal);
      }
    } else {
      alert("re run again this time select quantity");
    }
  }
  else {
    alert("only enter name")
  }
} else if (userInput == "") {
  alert("please re run or select any option 1,2 or 3");
} else {
  alert("please select correct data ");
}