from flask import jsonify, request
from flask_restful import Resource
from marshmallow.exceptions import ValidationError

from role_decorator import role_required
from models.user import Score
from models.admin import Quiz
from schemas.user import ScoresSchema
from schemas.admin import QuizSchema
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt

scores_schema = ScoresSchema()
quiz_schema = QuizSchema()


class ScoreListResource(Resource):
    @jwt_required()
    @role_required(['user'])
    def post(self):
        json_data = request.get_json()
        print('jsondata',json_data)
        try:
            print('jsondata',json_data)
            data = scores_schema.load(json_data)
            print('data:',data)
            score = Score(**data)
            score.save()
            serialized_score = scores_schema.dump(score)
            print('serialized_score:', serialized_score)
            return serialized_score, 201
        except ValidationError as err:
            return {
                'message': 'Validation errors',
                'errors': err.messages
            }, 400

class ScoreResource(Resource):
    @jwt_required()
    @role_required(['user'])
    def get(self, userId):
        scores = Score.query.filter_by(user_id = int(userId)).all()
        return scores_schema.dump(scores, many=True), 200

class QuizFilteredResource(Resource):
    @jwt_required()
    @role_required(['user'])
    def get(selfe):
        userId = get_jwt_identity()
        dummy = Score.query.filter_by(user_id=int(userId)).all()
        print('dummy',dummy)
        
        dummy2 = [score.quiz_id for score in dummy]  
        print('dummy2',dummy2)
        
        quizzes = Quiz.query.filter(~Quiz.id.in_(dummy2),Quiz.questions.any()).all()  
        print('quizzes',quizzes)
        return quiz_schema.dump(quizzes, many=True), 200
    
