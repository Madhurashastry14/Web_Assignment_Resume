$(function () {
  // Mobile navigation menu
  $(".menu-toggle").on("click", function () {
    const expanded = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", String(!expanded));
    $(".nav-links").toggleClass("open");
  });

  // Automatically update the copyright year
  $("#year").text(new Date().getFullYear());

  // Front-end-only contact form validation
  $("#contactForm").on("submit", function (event) {
    event.preventDefault();
    const name = $("#name").val().trim();
    const email = $("#email").val().trim();
    const message = $("#message").val().trim();

    if (!name || !email || !message) {
      $("#formStatus").text("Please complete all fields.");
      return;
    }
    $("#formStatus").text(
      "All fields look valid. This demo does not send the message.",
    );
    this.reset();
  });
});
