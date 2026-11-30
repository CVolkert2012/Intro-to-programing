function checkBudget() {

    var customerName =
        document.getElementById("customerName").value;

    var budget =
        document.getElementById("budget").value;

    var total = 25;

    if (customerName == "") {

        document.getElementById("result").innerHTML =
            "Please enter your name.";

    } else if (budget >= total) {

        document.getElementById("result").innerHTML =
            "Order Approved! Thank you, " + customerName;

    } else {

        document.getElementById("result").innerHTML =
            "Budget Too Low!";

    }

}