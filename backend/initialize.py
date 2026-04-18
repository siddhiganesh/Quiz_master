from extensions import db
from models.user import Role, User
from utils import hash_password
from datetime import datetime


def initialize(app):
    app.app_context().push()
    db.create_all()

    admin_role = Role.query.filter_by(name="admin").first()
    user_role = Role.query.filter_by(name="user").first()
    if not admin_role:
        admin_role = Role(name="admin")
        user_role = Role(name="user")
        db.session.add_all([admin_role, user_role])
        db.session.commit()

    admin_user = User.query.filter_by(fullname="admin").first()
    if not admin_user:
        admin_user = User(email="admin@admin.com", fullname="admin", is_active=True, password = hash_password("admin"), qualification = "admin", dob = datetime.strptime('2000-01-01', '%Y-%m-%d').date())
        admin_user.roles.append(admin_role)
        db.session.add(admin_user)
        db.session.commit()