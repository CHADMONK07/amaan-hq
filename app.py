import os
import re
import sqlite3
from datetime import datetime, timezone
from pathlib import Path

from flask import Flask, flash, redirect, render_template, request, url_for

BASE_DIR = Path(__file__).resolve().parent
DATABASE = BASE_DIR / "messages.db"

app = Flask(__name__)
app.config["SECRET_KEY"] = os.environ.get(
    "SECRET_KEY", "local-development-key-change-before-deployment"
)
app.config["MAX_CONTENT_LENGTH"] = 64 * 1024

EMAIL_PATTERN = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def get_db():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


def initialise_database():
    with get_db() as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                subject TEXT NOT NULL,
                message TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )


initialise_database()


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/contact", methods=["POST"])
def contact():
    name = request.form.get("name", "").strip()
    email = request.form.get("email", "").strip()
    subject = request.form.get("subject", "").strip()
    message = request.form.get("message", "").strip()

    if not all((name, email, subject, message)):
        flash("Please complete every field before sending your message.", "error")
        return redirect(url_for("index") + "#contact")

    if (
        len(name) > 80
        or len(email) > 120
        or len(subject) > 120
        or len(message) > 3000
    ):
        flash("One or more fields are too long. Please shorten your message.", "error")
        return redirect(url_for("index") + "#contact")

    if not EMAIL_PATTERN.fullmatch(email):
        flash("Please enter a valid email address.", "error")
        return redirect(url_for("index") + "#contact")

    with get_db() as connection:
        connection.execute(
            """
            INSERT INTO messages (name, email, subject, message, created_at)
            VALUES (?, ?, ?, ?, ?)
            """,
            (name, email, subject, message, datetime.now(timezone.utc).isoformat()),
        )

    flash("Message received. Thanks for reaching out!", "success")
    return redirect(url_for("index") + "#contact")


@app.errorhandler(404)
def page_not_found(_error):
    return render_template("index.html"), 404


@app.errorhandler(413)
def request_too_large(_error):
    flash("That submission is too large. Please shorten your message.", "error")
    return redirect(url_for("index") + "#contact")


if __name__ == "__main__":
    app.run(debug=True)
