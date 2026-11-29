
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap');

:root {
    --gold: #d6b35c;
    --gold-light: #f6df9a;
    --gold-dark: #94712e;
    --black: #08090c;
    --glass: rgba(255,255,255,0.055);
    --glass-border: rgba(255,255,255,0.12);
    --text: #f5f2e9;
    --muted: #a5a5a5;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: 'Cairo', sans-serif;
    background:
        radial-gradient(ellipse at 15% 15%, rgba(180,135,45,0.13), transparent 40%),
        radial-gradient(ellipse at 85% 65%, rgba(80,90,120,0.10), transparent 40%),
        #08090c;
    color: var(--text);
    min-height: 100vh;
    overflow-x: hidden;
}

body::before {
    content: "";
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: -1;
    background:
        radial-gradient(circle at 50% 0%, rgba(214,179,92,0.09), transparent 35%);
}

/* NAVBAR */

.navbar {
    width: 92%;
    max-width: 1450px;
    margin: 22px auto;
    padding: 16px 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;

    background: rgba(255,255,255,0.055);
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 22px;

    backdrop-filter: blur(25px);
    -webkit-backdrop-filter: blur(25px);

    box-shadow:
        0 12px 40px rgba(0,0,0,0.35),
        inset 0 1px 0 rgba(255,255,255,0.08);

    position: sticky;
    top: 12px;
    z-index: 1000;
}

.logo {
    color: var(--gold-light);
    font-size: 24px;
    font-weight: 900;
    text-decoration: none;
    letter-spacing: 1px;
}

.logo span {
    color: white;
}

.nav-links {
    display: flex;
    gap: 27px;
    flex-wrap: wrap;
}

.nav-links a {
    color: #ddd;
    text-decoration: none;
    font-size: 14px;
    font-weight: 600;
    transition: 0.3s;
    position: relative;
}

.nav-links a:hover {
    color: var(--gold-light);
    text-shadow: 0 0 15px rgba(214,179,92,0.5);
}

/* GENERAL */

.page {
    width: 100%;
    min-height: 70vh;
    animation: pageEnter 0.55s ease;
}

.hidden {
    display: none !important;
}

@keyframes pageEnter {
    from {
        opacity: 0;
        transform: translateY(15px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

button {
    font-family: inherit;
    border: none;
    cursor: pointer;
    transition: 0.3s;
}

/* HOME */

.hero {
    width: 92%;
    max-width: 1450px;
    min-height: 650px;
    margin: 45px auto;
    padding: 70px 7%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 50px;

    background:
        linear-gradient(120deg, rgba(255,255,255,0.065), rgba(255,255,255,0.015));
    border: 1px solid var(--glass-border);
    border-radius: 35px;

    backdrop-filter: blur(25px);
    -webkit-backdrop-filter: blur(25px);

    box-shadow:
        0 30px 80px rgba(0,0,0,0.4),
        inset 0 1px 0 rgba(255,255,255,0.08);
}

.hero-content {
    max-width: 650px;
}

.eyebrow,
.section-heading > span,
.dashboard-header > div > span {
    color: var(--gold);
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 3px;
}

.hero h1 {
    font-size: clamp(42px, 6vw, 78px);
    line-height: 1.2;
    margin: 22px 0;
    font-weight: 900;
}

.hero h1 span {
    background: linear-gradient(100deg, #fff1bd, #c49b42, #fff0b1);
    background-clip: text;
    -webkit-background-clip: text;
    color: transparent;
}

.hero-content > p {
    color: #bbb;
    font-size: 16px;
    line-height: 2;
    max-width: 530px;
}

.hero-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
    margin-top: 32px;
}

.hero-buttons button,
.service-info button,
.barber-info button,
#bookingForm > button,
#loginForm > button {
    padding: 13px 25px;
    border-radius: 12px;
    color: #17130b;
    font-weight: 800;
    background: linear-gradient(135deg, #f7e3a2, #c39a42, #e9cc7c);
    box-shadow: 0 8px 25px rgba(190,150,65,0.22);
}

.hero-buttons button:hover,
.service-info button:hover,
.barber-info button:hover,
#bookingForm > button:hover,
#loginForm > button:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 30px rgba(214,179,92,0.4);
}

.hero-buttons .outline-btn {
    color: var(--gold-light);
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(214,179,92,0.5);
    box-shadow: none;
}

.hero-stats {
    display: flex;
    gap: 55px;
    margin-top: 55px;
}

.hero-stats h3 {
    color: var(--gold-light);
    font-size: 26px;
}

.hero-stats span {
    color: #999;
    font-size: 12px;
}

.hero-decoration {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 280px;
}

.gold-circle {
    width: 280px;
    height: 280px;
    border-radius: 50%;
    border: 2px solid rgba(214,179,92,0.7);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    background: radial-gradient(circle, rgba(214,179,92,0.14), rgba(255,255,255,0.015) 65%);
    box-shadow:
        0 0 45px rgba(214,179,92,0.13),
        inset 0 0 45px rgba(214,179,92,0.09);
}

.gold-circle span {
    font-size: 80px;
    font-weight: 900;
    color: var(--gold-light);
}

.gold-circle small {
    color: #c6b17d;
    letter-spacing: 3px;
    font-size: 10px;
}

/* SECTION HEADINGS */

.section-heading {
    text-align: center;
    padding: 70px 20px 25px;
}

.section-heading h1 {
    color: var(--gold-light);
    font-size: clamp(30px, 4vw, 43px);
    margin: 12px 0;
    font-weight: 900;
}

.section-heading p {
    color: #aaa;
}

/* PRICE NOTICE */

.price-notice {
    width: 90%;
    max-width: 850px;
    margin: 25px auto 45px;
    padding: 28px;
    text-align: center;

    background: linear-gradient(135deg, rgba(214,179,92,0.12), rgba(255,255,255,0.035));
    border: 1px solid rgba(214,179,92,0.35);
    border-radius: 22px;

    backdrop-filter: blur(25px);
    -webkit-backdrop-filter: blur(25px);

    box-shadow:
        0 15px 40px rgba(0,0,0,0.25),
        inset 0 1px 0 rgba(255,255,255,0.08);
}

.price-notice h3 {
    color: var(--gold-light);
    font-size: 23px;
    margin-bottom: 12px;
}

.price-notice p {
    color: #ddd;
    line-height: 2;
    margin-bottom: 10px;
}

.price-notice span {
    color: var(--gold);
    font-size: 13px;
}

/* SERVICES */

.service-container,
.barber-container {
    width: 92%;
    max-width: 1450px;
    margin: 0 auto 80px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 25px;
}

.service-card,
.barber-card {
    overflow: hidden;
    border-radius: 22px;
    background: rgba(255,255,255,0.055);
    border: 1px solid rgba(255,255,255,0.12);

    backdrop-filter: blur(22px);
    -webkit-backdrop-filter: blur(22px);

    box-shadow:
        0 15px 40px rgba(0,0,0,0.25),
        inset 0 1px 0 rgba(255,255,255,0.07);

    transition: 0.35s;
}

.service-card:hover,
.barber-card:hover {
    transform: translateY(-9px);
    border-color: rgba(214,179,92,0.55);
    box-shadow: 0 20px 45px rgba(0,0,0,0.4), 0 0 25px rgba(214,179,92,0.08);
}

.service-card img,
.barber-card img {
    width: 100%;
    height: 210px;
    object-fit: cover;
    display: block;
    filter: brightness(0.8);
    transition: 0.4s;
}

.service-card:hover img,
.barber-card:hover img {
    filter: brightness(1);
    transform: scale(1.04);
}

.service-info,
.barber-info {
    padding: 23px;
}

.service-info h3,
.barber-info h3 {
    color: var(--gold-light);
    font-size: 20px;
    margin-bottom: 9px;
}

.service-info p,
.barber-info p {
    color: #aaa;
    font-size: 13px;
    line-height: 1.9;
    min-height: 48px;
}

.service-info span,
.barber-info span {
    display: block;
    color: var(--gold);
    font-weight: 800;
    margin: 15px 0;
}

.service-info button,
.barber-info button {
    width: 100%;
    margin-top: 10px;
}

/* BOOKING */

.booking-container {
    width: 90%;
    max-width: 1100px;
    margin: 30px auto 90px;
    display: grid;
    grid-template-columns: 0.8fr 1.2fr;
    gap: 30px;
    align-items: start;
}

.booking-info,
#bookingForm,
.login-container,
.dashboard-table,
.stat-card {
    background: rgba(255,255,255,0.055);
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 23px;
    padding: 30px;

    backdrop-filter: blur(25px);
    -webkit-backdrop-filter: blur(25px);

    box-shadow:
        0 18px 45px rgba(0,0,0,0.25),
        inset 0 1px 0 rgba(255,255,255,0.07);
}

.booking-info h2,
#bookingForm h2 {
    color: var(--gold-light);
    font-size: 25px;
    margin-bottom: 18px;
}

.booking-info p {
    color: #aaa;
    line-height: 2;
    margin-bottom: 25px;
}

.booking-feature {
    color: #ddd;
    margin: 18px 0;
    padding: 12px;
    border-radius: 10px;
    background: rgba(255,255,255,0.035);
}

#bookingForm,
#loginForm {
    display: flex;
    flex-direction: column;
}

#bookingForm label,
#loginForm label {
    color: #ddd;
    margin: 14px 0 7px;
    font-size: 14px;
    font-weight: 600;
}

#bookingForm input,
#bookingForm select,
#loginForm input,
.booking-filter select {
    width: 100%;
    padding: 14px;
    border-radius: 11px;
    border: 1px solid rgba(255,255,255,0.13);
    background: rgba(0,0,0,0.3);
    color: white;
    font-family: inherit;
    outline: none;
    transition: 0.3s;
}

#bookingForm input:focus,
#bookingForm select:focus,
#loginForm input:focus {
    border-color: var(--gold);
    box-shadow: 0 0 0 3px rgba(214,179,92,0.1);
}

#bookingForm select option,
.booking-filter select option {
    background: #171717;
    color: white;
}

#bookingForm > button,
#loginForm > button {
    margin-top: 25px;
    font-size: 16px;
}

#result,
#loginMessage {
    margin-top: 15px;
    color: var(--gold-light);
    text-align: center;
}

/* LOGIN */

.login-container {
    width: 90%;
    max-width: 480px;
    margin: 80px auto;
    text-align: center;
}

.login-icon {
    width: 90px;
    height: 90px;
    margin: 0 auto 20px;
    border: 1px solid var(--gold);
    border-radius: 50%;
    display: grid;
    place-items: center;
    color: var(--gold-light);
    font-size: 32px;
    font-weight: 900;
    box-shadow: 0 0 30px rgba(214,179,92,0.12);
}

.login-container > span {
    color: var(--gold);
    font-size: 12px;
    letter-spacing: 2px;
}

.login-container h1 {
    color: var(--gold-light);
    font-size: 27px;
    margin: 15px 0;
}

.login-container > p {
    color: #aaa;
    margin-bottom: 25px;
}

/* DASHBOARD */

.dashboard-header {
    width: 90%;
    max-width: 1450px;
    margin: 65px auto 35px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
}

.dashboard-header h1 {
    color: var(--gold-light);
    font-size: 35px;
    margin: 8px 0;
}

.dashboard-header p {
    color: #aaa;
}

.logout-btn {
    padding: 12px 25px;
    border-radius: 12px;
    color: white;
    background: rgba(255,70,70,0.12);
    border: 1px solid rgba(255,70,70,0.35);
}

.logout-btn:hover {
    background: rgba(255,70,70,0.25);
}

.dashboard-stats {
    width: 90%;
    max-width: 1450px;
    margin: auto;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 18px;
}

.stat-card {
    padding: 24px;
}

.stat-card span {
    color: #aaa;
    font-size: 13px;
}

.stat-card h2 {
    color: var(--gold-light);
    font-size: 34px;
    margin-top: 12px;
}

.dashboard-table {
    width: 90%;
    max-width: 1450px;
    margin: 35px auto 80px;
}

.dashboard-table h2 {
    color: var(--gold-light);
    margin-bottom: 25px;
}

.booking-filter {
    display: flex;
    align-items: center;
    gap: 15px;
    flex-wrap: wrap;
    margin-bottom: 25px;
}

.booking-filter label {
    color: #ccc;
}

.booking-filter select {
    max-width: 250px;
}

.booking-item {
    padding: 22px;
    margin: 15px 0;
    border-radius: 15px;
    border: 1px solid rgba(255,255,255,0.1);
    background: rgba(255,255,255,0.035);
    color: #ddd;
    line-height: 2;
}

.booking-item strong {
    color: var(--gold-light);
    font-size: 18px;
}

.confirm-booking,
.delete-booking {
    padding: 9px 16px;
    margin: 5px;
    border-radius: 9px;
    font-family: inherit;
    font-weight: 700;
}

.confirm-booking {
    color: #07170d;
    background: #72d69a;
}

.delete-booking {
    color: white;
    background: #b84949;
}

/* FOOTER */

footer {
    margin-top: 70px;
    padding: 50px 20px;
    text-align: center;
    background: rgba(255,255,255,0.035);
    border-top: 1px solid rgba(255,255,255,0.1);
}

footer h2 {
    color: var(--gold-light);
    font-size: 27px;
    letter-spacing: 3px;
}

footer p {
    color: #aaa;
    font-size: 12px;
    letter-spacing: 3px;
    margin: 12px 0;
}

footer small {
    color: #666;
}

/* RESPONSIVE */

@media (max-width: 850px) {

    .navbar {
        justify-content: center;
        padding: 18px;
    }

    .nav-links {
        justify-content: center;
        gap: 15px;
    }

    .hero {
        flex-direction: column;
        text-align: center;
        padding: 45px 25px;
    }

    .hero-content {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .hero-stats {
        justify-content: center;
    }

    .booking-container {
        grid-template-columns: 1fr;
    }

    .hero-decoration {
        min-width: auto;
    }

    .gold-circle {
        width: 220px;
        height: 220px;
    }

    .gold-circle span {
        font-size: 65px;
    }
}

@media (max-width: 500px) {

    .navbar {
        width: 95%;
        border-radius: 17px;
    }

    .nav-links {
        gap: 12px;
    }

    .nav-links a {
        font-size: 12px;
    }

    .hero {
        width: 95%;
        min-height: auto;
        padding: 40px 18px;
    }

    .hero-stats {
        gap: 25px;
    }

    .service-container,
    .barber-container {
        grid-template-columns: 1fr;
    }

    .booking-container {
        width: 95%;
    }

    .booking-info,
    #bookingForm,
    .login-container,
    .dashboard-table {
        padding: 22px;
    }
}
