
/* ================= 30-MINUTE SESSION PROTECTION ================= */

(function () {

    const TIMEOUT = 30 * 60 * 1000;
    const LOGIN_PAGE = "login.html";

    function expireSession() {

        sessionStorage.removeItem("demoAccessRecord");

        localStorage.removeItem("demoSessionActive");
        localStorage.removeItem("demoLastActivity");

        window.location.replace(LOGIN_PAGE);

    }

    function checkSession() {

        const record = sessionStorage.getItem("demoAccessRecord");

        const active = localStorage.getItem("demoSessionActive");

        const lastActivity = Number(
            localStorage.getItem("demoLastActivity")
        );

        if (
            !record ||
            active !== "true" ||
            !lastActivity ||
            Date.now() - lastActivity >= TIMEOUT
        ) {

            expireSession();

            return false;

        }

        return true;

    }

    // Check immediately when the page opens

    if (!checkSession()) {
        return;
    }

    // Record genuine user activity

    function updateActivity() {

        if (!checkSession()) {
            return;
        }

        localStorage.setItem(
            "demoLastActivity",
            String(Date.now())
        );

    }

    // User interactions

    ["click", "keydown", "touchstart", "scroll", "pointerdown"]
    .forEach(function (eventName) {

        document.addEventListener(
            eventName,
            updateActivity,
            { passive: true }
        );

    });

    // Check when the user returns to the browser

    document.addEventListener("visibilitychange", function () {

        if (!document.hidden) {
            checkSession();
        }

    });

    window.addEventListener("focus", checkSession);

    window.addEventListener("pageshow", checkSession);

    // Periodic expiration check

    setInterval(function () {

        checkSession();

    }, 15000);

})();
