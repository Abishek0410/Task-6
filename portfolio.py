from flask import Flask, render_template, send_from_directory

app = Flask(_name_)

# -----------------------------
# Home route (serves portfolio page)
# -----------------------------
@app.route('/')
def portfolio():
    return render_template('portfolio.html')

# -----------------------------
# Resume download route (optional)
# -----------------------------
@app.route('/download_resume')
def download_resume():
    return send_from_directory(
        directory=app.root_path,
        path='Abishek_Resume.pdf',
        as_attachment=True
    )

# -----------------------------
# Main entry point
# -----------------------------
if _name_ == '_main_':
    app.run(debug=True)
