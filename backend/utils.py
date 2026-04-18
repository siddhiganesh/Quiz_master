from passlib.hash import pbkdf2_sha256 as sha
from itsdangerous import URLSafeTimedSerializer
from flask import current_app
from jinja2 import Template


def hash_password(password):
    return sha.hash(password)

def check_password(password, hashed):
    return sha.verify(password, hashed)

# def format_report(html_template, data):
#     with open(html_template) as file:
#         template = Template(file.read())
#         return template.render(data = data)




# def generate_token(email, salt = None):
#     serializer = URLSafeTimedSerializer(current_app.config['SECRET_KEY'])
#     return serializer.dumps(email, salt = salt)

# def verify_token(token, max_age = (30*60), salt = None):
#     serializer = URLSafeTimedSerializer(current_app.config['SECRET_KEY'])
#     try:
#         email = serializer.loads(token, salt = salt, max_age = max_age)
#     except:
#         return False
#     return email