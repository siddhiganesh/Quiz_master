import os
from flask import jsonify, request
from flask_restful import Resource
from marshmallow.exceptions import ValidationError
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt

from role_decorator import role_required
from models.admin import Subject, Chapter, Quiz, Question
from schemas.admin import SubjectSchema, ChapterSchema, QuizSchema, QuestionSchema

subject_schema = SubjectSchema()
chapter_schema = ChapterSchema()
quiz_schema = QuizSchema()
question_schema = QuestionSchema()


class SubjectListResource(Resource):
    @jwt_required()
    @role_required(['admin'])
    def get(self):
        subjects = Subject.query.all()
        return subject_schema.dump(subjects, many=True), 200  # Return JSON response

    @jwt_required()
    @role_required(['admin'])
    def post(self):
        json_data = request.get_json()
        try:
            data = subject_schema.load(json_data)
            subject = Subject(**data)
            subject.save()
            return subject_schema.dump(subject), 201
        except ValidationError as err:
            return {
                'message': 'Validation errors',
                'errors': err.messages
            }, 400
        
class ChapterListResource(Resource):
    @jwt_required()
    @role_required(['admin'])
    def get(self):
        chapters = Chapter.query.all()
        return chapter_schema.dump(chapters, many=True), 200
        
    @jwt_required()
    @role_required(['admin'])
    def post(self):
        json_data = request.get_json()
        try:
            data = chapter_schema.load(json_data)
            chapter = Chapter(**data)
            chapter.save()
            return chapter_schema.dump(chapter), 201
        except ValidationError as err:
            return {
                'message': 'Validation errors',
                'errors': err.messages
            }, 400
        
class QuizListResource(Resource):
    @jwt_required()
    @role_required(['admin'])
    def get(self):
        quizzes = Quiz.query.all()
        return quiz_schema.dump(quizzes, many=True), 200

    @jwt_required()
    @role_required(['admin'])
    def post(self):
        json_data = request.get_json()
        try:
            data = quiz_schema.load(json_data)
            quiz = Quiz(**data)
            quiz.save()
            return quiz_schema.dump(quiz), 201
        except ValidationError as err:
            return {
                'message': 'Validation errors',
                'errors': err.messages
            }, 400


class QuestionListResource(Resource):
    @jwt_required()
    @role_required(['admin'])
    def get(self):
        questions = Question.query.all()
        return question_schema.dump(questions, many=True), 200
    
    @jwt_required()
    @role_required(['admin'])
    def post(self):
        json_data = request.get_json()
        try:
            data = question_schema.load(json_data)
            print('data',data)
            question = Question(**data)
            print('question',question)
            quiz_id = data['quiz_id']
            quiz = Quiz.query.filter_by(id = quiz_id).first()
            chapter_id = quiz.chapter_id
            chapter = Chapter.query.filter_by(id = chapter_id).first()
            chapter.numQuestions = chapter.numQuestions + 1
            print('question',question)
            question.save()
            return question_schema.dump(question), 201
        except ValidationError as err:
            return {
                'message': 'Validation errors',
                'errors': err.messages
            }, 400
    
class SubjectResource(Resource):
    @jwt_required()
    @role_required(['admin'])
    def get(self, subjectId):
        subject = Subject.query.filter_by(id = subjectId ).first()
        return subject_schema.dump(subject), 200
    
    @jwt_required()
    @role_required(['admin'])
    def delete(self, subjectId):
        subject = Subject.query.filter_by(id = subjectId).first()
        if subject.chapters:
            for chapter in subject.chapters:
                chapter.delete()
        subject.delete()
        return {}, 204

class ChapterResource(Resource):
    @jwt_required()
    @role_required(['admin'])
    def get(self, chapterId):
        chapter = Chapter.query.filter_by(id = chapterId ).first()
        return chapter_schema.dump(chapter), 200
    
    @jwt_required()
    @role_required(['admin'])
    def delete(self, chapterId):
        chapter = Chapter.query.filter_by(id = chapterId ).first()
        chapter.delete()
        return {}, 204
    
    @jwt_required()
    @role_required(['admin'])
    def put(self, chapterId):
        json_data = request.get_json()
        try:
            chapter = Chapter.query.filter_by(id = chapterId).first()
            chapter.name = json_data.get('name')
            chapter.description = json_data.get('description')
            # chapter.subject_id = data['subject_id']
            # chapter.numQuestions = data['numQuestions']
            chapter.save()
            response = {
                "message": "Chapter updated successfully",
                "chapter": {
                    "id": chapter.id,
                    "name": chapter.name,
                    "description": chapter.description,
                }
            }
            return response, 200

        except ValidationError as err:
            return {
                'message': 'Validation errors',
                'errors': err.messages
            }, 400
    
class ChapterUpdateResource(Resource):
    @jwt_required()
    @role_required(['admin'])
    def put(self):
        json_data = request.get_json()
        try:
            chapterName = json_data.get('name')
            chapter = Chapter.query.filter_by(name = chapterName ).first()
            chapter.name = json_data.get('name')
            chapter.description = json_data.get('description')
            # chapter.subject_id = data['subject_id']
            # chapter.numQuestions = data['numQuestions']
            chapter.save()
            response = jsonify({
                "message": "Chapter updated successfully",
                "chapter": {
                    "id": chapter.id,
                    "name": chapter.name,
                    "description": chapter.description,
                }
            })
            response.headers.add("Access-Control-Allow-Origin", "*")  # Manually adding CORS header
            return response, 200

        except ValidationError as err:
            return {
                'message': 'Validation errors',
                'errors': err.messages
            }, 400
    
class QuizQuestionResource(Resource):
    @jwt_required()
    @role_required(['admin'])
    def get(self):
        quizzes = (
            Quiz.query.join(Chapter, Quiz.chapter_id == Chapter.id)
            .filter(Quiz.chapter_id.isnot(None))
            .all()
        )

        return quiz_schema.dump(quizzes, many=True), 200



class QuizResource(Resource):
    @jwt_required()
    @role_required(['admin'])
    def get(self, quizId):
        quiz = Quiz.query.filter_by(id = quizId ).first()
        print(quiz)


        # quiz.questions = Question.query.filter_by(quiz_id = quizId ).all()
        return quiz_schema.dump(quiz), 200
    
    @jwt_required()
    @role_required(['admin'])
    def delete(self, quizId):
        quiz = Quiz.query.filter_by(id = quizId ).first()
        if quiz.questions:
            for question in quiz.questions:
                ques = Question.query.filter_by(id = question.id).first()
                ques.delete()
        quiz.delete()
        return {}, 204
    
class QuestionResource(Resource):
    @jwt_required()
    @role_required(['admin'])
    def delete(self, questionId):
        print
        question = Question.query.filter_by(id = questionId ).first()
        question.delete()
        return {}, 204
    
    @jwt_required()
    @role_required(['admin'])
    def get(self, questionId):
        question = Question.query.filter_by(id = questionId ).first()
        return question_schema.dump(question), 200
    
    @jwt_required()
    @role_required(['admin'])
    def put(self, questionId):
        json_data = request.get_json()
        print('json_data',json_data)
        try:
            question = Question.query.filter_by(id = questionId).first()
            question.title = json_data.get('title')
            question.question = json_data.get('question')
            question.option1 = json_data.get('option1')
            question.option2 = json_data.get('option2')
            question.option3 = json_data.get('option3')
            question.option4 = json_data.get('option4')
            question.option4 = json_data.get('option4')
            question.answer = json_data.get('answer')
            # question.subject_id = data['subject_id']
            # question.numQuestions = data['numQuestions']
            question.save()
            response = {
                "message": "question updated successfully",
                "question": {
                    "id": question.id,
                    "question": question.question,
                    "title": question.title,
                    "option1": question.option1,
                    "option2": question.option2,
                    "option3": question.option3,
                    "option4": question.option4,
                    "answer": question.answer,
                }
            }
            print('response',response)
            return response, 200

        except ValidationError as err:
            return {
                'message': 'Validation errors',
                'errors': err.messages
            }, 400