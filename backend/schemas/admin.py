from marshmallow import fields, Schema, pre_load

class ChapterSchema(Schema):
    class Meta:
        ordered = True

    id = fields.Int(dump_only=True)
    name = fields.Str(required=True)
    description = fields.Str(required=True)  
    numQuestions = fields.Int(dump_only=True)
    subject_id = fields.Int(required=True) 

    @pre_load
    def convert_types(self, data, **kwargs):
        """Ensure id and subject_id are integers before validation."""
        if "id" in data:
            data["id"] = int(data["id"]) if data["id"].isdigit() else None
        if "subject_id" in data:
            data["subject_id"] = int(data["subject_id"]) if data["subject_id"].isdigit() else None
        return data

class SubjectSchema(Schema):
    class Meta:
        ordered = True

    id = fields.Int(dump_only=True)
    name = fields.Str(required=True)
    description = fields.Str(required=True)  

    # Include related chapters
    chapters = fields.Method("get_chapters", dump_only=True)

    def get_chapters(self, obj):
        """Return only chapters where subject_id matches the current subject id"""
        return ChapterSchema(many=True).dump(
            [chapter for chapter in obj.chapters if chapter.subject_id == obj.id]
        )




class QuestionSchema(Schema):
    class Meta:
        ordered = True

    id = fields.Int(dump_only=True)
    question = fields.Str(required=True)
    title = fields.Str(required=True)
    option1 = fields.Str(required=True)
    option2 = fields.Str(required=True)
    option3 = fields.Str(required=True)
    option4 = fields.Str(required=True)
    answer = fields.Int(required=True)
    quiz_id = fields.Int(required=True)
    chapter_id = fields.Int(required=True)

class QuizSchema(Schema):
    class Meta:
        ordered = True

    id = fields.Int(dump_only=True)
    subject_id = fields.Int(required=True)
    chapter_id = fields.Int(required=True)
    date = fields.Date(required=True)
    duration = fields.Int(required=True)

    questions = fields.Method("get_questions", dump_only=True)

    def get_questions(self, obj):
        """Return only chapters where subject_id matches the current subject id"""
        return QuestionSchema(many=True).dump(
            [question for question in obj.questions if question.quiz_id == obj.id]
        )