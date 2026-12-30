# AMAAN'S HQ

A personal portfolio website built with Flask for the CS50x Final Project.
### VIDEO LINK
[WATCH VIDEO](https://youtu.be/nM39necjxH8)
## Project overview

AMAAN'S HQ is a one-page, responsive portfolio that presents the owner's interests and ongoing development across software, academics and hybrid fitness. It includes:

- A custom illustrated-style hero scene made with CSS (no personal photo required).
- Current Operations cards for building, learning and training.
- An About section describing personal values and approach to growth.
- A Technical Arsenal section with honest skill-level labels.
- A Project Lab featuring the Arduino Solar Tracker project.
- A Learning Journey dashboard.
- A Hybrid Zone for strength, endurance and training milestones.
- A filterable Hall of Fame.
- A working contact form that validates submissions and stores them in SQLite.

## Files

```text
project/
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
├── templates/
│   ├── layout.html
│   └── index.html
└── static/
    ├── css/
    │   └── styles.css
    ├── js/
    │   └── script.js
    └── images/
```

The current hero character is a CSS illustration, so the images folder can remain empty. A custom character image can be integrated later.

## Run in the CS50 Codespace

Open the terminal in the `project` directory:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
flask --app app run --debug --host=0.0.0.0
```

Open the **Ports** tab, find port `5000`, and open the forwarded address.

If the environment already has Flask installed, you can simply run:

```bash
flask --app app run --debug --host=0.0.0.0
```

## Contact form

The contact form is handled by the `/contact` Flask route. It validates required fields and the email format, then stores the message in `messages.db` using parameterized SQL. The database is created automatically on the first run.

The database file is excluded from Git using `.gitignore`. This local demo stores submissions; it does not send email notifications.

## Before submission

1. Replace or add real social links only after confirming the URLs.
2. Add a real character illustration if desired; the site works without it.
3. Test the site at desktop and mobile widths.
4. Test the contact form and verify that a success message appears.
5. Record a short video demonstrating the site, its interactions and the Flask contact form.
6. Update this README if you make additional changes.

## Technologies

- Python
- Flask
- HTML
- CSS
- JavaScript
- SQLite
- Lucide icons
- Google Fonts
