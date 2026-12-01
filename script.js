const app = document.getElementById("app");

const pages = {
    "/": `
        <section class="page">
            <h1>Welcome to Creative Home</h1>
            <p>Explore our creative and modern web solutions.</p>
        </section>
    `,

    "/about": `
        <section class="page">
            <h1>About Us</h1>
            <p>Creative Home is a simple website created to demonstrate a Single Page Application.</p>
        </section>
    `,

    "/services": `
        <section class="page">
            <h1>Our Services</h1>
            <p>We provide creative and modern web solutions.</p>
            <ul>
                <li>Web Design</li>
                <li>Frontend Development</li>
                <li>Responsive Websites</li>
            </ul>
        </section>
    `,

    "/contact": `
        <section class="page">
            <h1>Contact Us</h1>
            <p>Email: creativehome@example.com</p>
            <p>Thank you for visiting our website.</p>
        </section>
    `
};

function getRoute() {
    return window.location.hash.replace("#", "") || "/";
}

function renderPage(route) {
    if (pages[route]) {
        app.innerHTML = pages[route];
    } else {
        app.innerHTML = `
            <section class="page">
                <h1>404 - Page Not Found</h1>
                <p>The page you are looking for does not exist.</p>
                <a href="/" data-link>Go to Home</a>
            </section>
        `;
    }

    app.focus();
}

function navigate(route) {
    history.pushState({ route: route }, "", "#" + route);
    renderPage(route);
}

document.addEventListener("click", function (event) {
    const link = event.target.closest("[data-link]");

    if (link) {
        event.preventDefault();

        let route = link.getAttribute("href");

        if (route.startsWith("#")) {
            route = route.substring(1);
        }

        if (!route.startsWith("/")) {
            route = "/";
        }

        navigate(route);
    }
});

window.addEventListener("popstate", function () {
    renderPage(getRoute());
});

window.addEventListener("hashchange", function () {
    renderPage(getRoute());
});

renderPage(getRoute());