
document.addEventListener("DOMContentLoaded", function () {

    function showScreen(screenId) {
        document.querySelectorAll(".screen").forEach(function(screen) {
            screen.classList.add("hidden");
        });

        document.getElementById(screenId).classList.remove("hidden");
    }

    document.getElementById("openLetter").addEventListener("click", function() {

    const envelope = document.getElementById("envelope");

    this.disabled = true;

    envelope.classList.add("opening");

    setTimeout(function() {
        showScreen("letter");
    }, 850);

});

    document.getElementById("nextToMemories").addEventListener("click", function() {
        showScreen("memories");
    });

    document.getElementById("nextToEnding").addEventListener("click", function() {
        showScreen("ending");
    });

    document.getElementById("forgive").addEventListener("click", function() {
        showScreen("forgiven");
    });

    document.getElementById("notForgive").addEventListener("click", function() {
        showScreen("notForgiven");
    });

});
