document.addEventListener("DOMContentLoaded", function () {

  const statusText = document.getElementById("status-text");
  const testBtn = document.getElementById("test-btn");

  if (statusText) {
    statusText.textContent = "JavaScript Connected Successfully";
  }

  if (testBtn) {
    testBtn.addEventListener("click", function () {
      alert(APP_CONFIG.appName + " Setup Working!");
    });
  }

});