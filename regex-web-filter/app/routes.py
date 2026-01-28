from flask import Blueprint, render_template, request
from .utils import validate_with_regex

main = Blueprint("main", __name__)

@main.route("/", methods=["GET", "POST"])
def index():
    result = None
    if request.method == "POST":
        regex_pattern = request.form.get("regex")
        text_input = request.form.get("text")

        result = validate_with_regex(regex_pattern, text_input)

    return render_template("index.html", result=result)
