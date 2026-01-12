$(document).ready(function () {
    function updateAboutMe() {
        let aboutMeTexts = [
            "I am studying Backend Development.",
            "I love travelling the world."
        ];

        $("p:contains('Something about me')").each(function (index) {
            if (index < aboutMeTexts.length) {
                $(this).text(aboutMeTexts[index]);
            }
        });

        $("p:contains('| student name |')").text("Hello! I am Tord Voje, a dedicated software developer and tech enthusiast.");
    }

    updateAboutMe();

    $("p").click(function () {
        $(this).css({
            "background-color": "powderblue",
            "color": "white"
        });
    });
});
