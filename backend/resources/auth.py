import os
from flask import request, url_for, render_template, jsonify
from flask_restful import Resource
from marshmallow.exceptions import ValidationError
from flask_jwt_extended import create_access_token, create_refresh_token, jwt_required, get_jwt_identity, get_jwt


# from brevo import BrevoApi
from models.user import Role
from schemas.auth import RegistrationSchema, LoginSchema
from models.user import User
from utils import hash_password,check_password

# brevo = BrevoApi(api_key = os.environ.get('BREVO_API_KEY'))

registration_schema = RegistrationSchema()
login_schema = LoginSchema()

black_list = set()


class RegistrationResource(Resource):
    def post(self):
        json_data = request.get_json()
        try:
            data = registration_schema.load(json_data)
            if User.get_by_email(data.get('email')):
                return {
                    'message': 'User with email {} already exists'.format(data.get('email'))
                }, 400

            user = User(**data)
            user.password = hash_password(user.password)
            user.is_active = True
            user.roles.append(Role.query.filter_by(name = 'user').first())

            user.save()
            # token = generate_token(user.email, salt = 'activate')
            # subject = 'Activate your account to confirm registration'
            # link = url_for('activateuserresource', token = token, _external = True)
            # text = 'Please click on the link for registration'
            # print("Sending email to: {}".format(user.email))
            # html = render_template('activation_link.html', activation_link = link)
            # brevo.send_email(to = user.email, subject=subject, text=text, html = html)
            # print("Email sent successfully!")
            return registration_schema.dump(user), 201
                
        except ValidationError as err:
            return {
                'message': 'Validation errors',
                'errors': err.messages
            }, 400

# class ActivateUserResource(Resource):
#     def get(self, token):
#         email = verify_token(token, salt = 'activate')
#         if email is False:
#             return {
#                 'message': 'Invalid token'
#             }, 400
#         user = User.get_by_email(email=email)
#         if not user:
#             return {
#                 'message':'User does not exist'
#             }, 400
#         if user.is_active:
#             return {
#                 'message':'The user is already active'
#             }, 400
        
#         user.is_active = True
#         user.save()
#         return {}, 204
    

class LoginResource(Resource):
    def post(self):
        json_data = request.get_json()
        try:
            data = login_schema.load(json_data)
            user = User.get_by_email(data.get('email'))
            if not user:
                return {
                    'message': 'User with email {} does not exist'.format(data.get('email'))
                }, 400
            if not user.is_active:
                return {
                    'message': 'User is not active'
                }, 400
            if not check_password(data.get('password'), user.password):
                return {
                    'message': 'Invalid password'
                }, 400
            role_names = [role.name for role in user.roles]
            access_token = create_access_token(identity = str(user.id), additional_claims={"roles": role_names}, fresh=True)
            refresh_token = create_refresh_token(identity = str(user.id))
            return {
                'user': registration_schema.dump(user),
                'access_token':access_token,
                'refresh_token':refresh_token,
                'roles': role_names
            }, 200
        except ValidationError as err:
            return {
                'message': 'Validation errors',
                'errors': err.messages
            }, 400
        


class RevokeResource(Resource):
    @jwt_required()
    def post(self):
        jti = get_jwt()['jti']
        black_list.add(jti)

        return {
            'message':'Successfully logged out'
        }, 200