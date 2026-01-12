$(document).ready(function () {
    // Function to show toast when Like button is clicked
    $("#liveToastBtn").click(function () {
        $("#liveToast").toast("show");
    });

    // Function to handle "I'm Bored" button click
    $("#boredBtn").click(function () {
        $.get("http://boredapi.restapi.co.za/", function (response) {
            console.log("Bored API Response:", response);
        }).fail(function () {
            console.log("Error: Unable to fetch data from Bored API");
        });
    });
});
