from marshmallow import fields, Schema
from utils import hash_password
from flask import url_for

class RegistrationSchema(Schema):
    class Meta:
        ordered = True
    
    id = fields.Int(dump_only=True)
    email = fields.Str(required=True)
    password = fields.Str(required=True, load_only=True)
    fullname = fields.Str(required=True)
    qualification = fields.Str(required=True)
    dob = fields.Date(required=True)
    is_active = fields.Bool(default = True)
    

class LoginSchema(Schema):
    class Meta:
        ordered = True
    
    id = fields.Int(dump_only=True)
    email = fields.Str(required=True)
    password = fields.Str(required=True, load_only=True)
    