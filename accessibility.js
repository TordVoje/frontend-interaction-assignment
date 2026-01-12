$(document).ready(function () {
    let originalFontSize = $("p").css("font-size"); 

    $("#fontToggle").change(function () {
        if ($(this).is(":checked")) {
            $("p").css("font-size", "120%");
        } else {
            $("p").css("font-size", originalFontSize);
        }
    });
});
