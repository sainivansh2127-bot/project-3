// Get Buttons

var buttons = {

    monthly: document.getElementById("monthly"),

    yearly: document.getElementById("yearly")

};


// Get Prices and Units

var prices = document.querySelectorAll(".amount");

var units = document.querySelectorAll(".unit");


// Change Billing Period

function setPeriod(period) {


    // Update Prices

    prices.forEach(function(price) {

        price.textContent = price.dataset[period];

    });


    // Update Price Labels

    units.forEach(function(unit) {

        unit.textContent =
            period === "monthly"
            ? "per month"
            : "per year";

    });


    // Update Button Classes

    Object.keys(buttons).forEach(function(key) {

        buttons[key].setAttribute(

            "aria-pressed",

            String(key === period)

        );

        buttons[key].classList.toggle(

            "active",

            key === period

        );

    });

}


// Monthly Button

buttons.monthly.addEventListener("click", function() {

    setPeriod("monthly");

});


// Yearly Button

buttons.yearly.addEventListener("click", function() {

    setPeriod("yearly");

});


// Default Billing Period

setPeriod("monthly");