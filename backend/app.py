from flask import Flask, jsonify, send_from_directory, send_file
from flask_restful import Resource, Api
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_cors import CORS
from flask import make_response
import os
from celery_init import celery_init_app
from tasks import csv_report
from celery.result import AsyncResult
from config import Config
from extensions import db, jwt
from initialize import initialize
from celery.schedules import crontab
from resources.auth import (
    RegistrationResource,
    LoginResource,
    black_list,
    RevokeResource,
)
from resources.admin import (
    SubjectListResource,
    QuizResource,
    ChapterListResource,
    QuizListResource,
    QuestionListResource,
    ChapterResource,
    SubjectResource,
    QuizQuestionResource,
    ChapterUpdateResource,
    QuestionResource,
)
from resources.user import ScoreListResource, ScoreResource, QuizFilteredResource


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    db.init_app(app)

    register_extensions(app)
    register_resources(app)
    register_routes(app)

    return app


def register_extensions(app):
    jwt.init_app(app)
    CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)
    initialize(app)

    @jwt.token_in_blocklist_loader
    def check_if_token_in_blocklist(jwt_header, jwt_payload):
        return jwt_payload["jti"] in black_list


def register_resources(app):
    api = Api(app)

    # auth api resources
    api.add_resource(RegistrationResource, "/register")
    # api.add_resource(ActivateUserResource, '/users/activate/<string:token>')
    api.add_resource(LoginResource, "/login")

    # admin api resources
    api.add_resource(SubjectListResource, "/subjects")
    api.add_resource(ChapterListResource, "/chapters")
    api.add_resource(ChapterUpdateResource, "/chapter")
    api.add_resource(QuizListResource, "/quizzes")
    api.add_resource(QuestionListResource, "/questions")
    api.add_resource(QuestionResource, "/question/<int:questionId>")
    api.add_resource(QuizResource, "/quiz/<int:quizId>")
    api.add_resource(QuizFilteredResource, "/filtered-quizzes")
    api.add_resource(QuizQuestionResource, "/question-quizzes")
    api.add_resource(ChapterResource, "/chapter/<int:chapterId>")
    api.add_resource(SubjectResource, "/subject/<int:subjectId>")
    # api.add_resource(QuestionResource, '/question/<int:questionId>')

    # user api resources
    api.add_resource(ScoreListResource, "/score")
    api.add_resource(ScoreResource, "/scores/<int:userId>")

    api.add_resource(RevokeResource, "/logout")


def register_routes(app):
    @app.route('/api/csv_result/<file_id>')
    def download_csv(file_id):
        path = os.path.join("generated_csvs", f"{file_id}.csv")
        
        if not os.path.exists(path):
            return jsonify({"error": "File not found"}), 404

        response = make_response(send_file(
            path,
            mimetype='text/csv',
            as_attachment=True,
            download_name='quiz_scores.csv'
        ))
        response.headers.add("Access-Control-Allow-Origin", "*")
        return response

    @app.route("/api/export")
    def export_csv():
        result = csv_report.delay()
        return jsonify(
            {
                "id": result.id,
                "result": result.result
            }
        )

    @app.route("/api/csv_result/<string:id>")
    def csv_result(id):
        result = AsyncResult(id)
        return send_from_directory('static', result.result)


app = create_app()
celery = celery_init_app(app)
celery.autodiscover_tasks()

# @celery.on_after_finalize.connect
# def setup_periodic_tasks(sender, **kwargs):
#     sender.add_periodic_task(crontab(minute=10, hour=10), monthly_report.s())


if __name__ == "__main__":
    app.run(debug=True)
