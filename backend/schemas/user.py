from marshmallow import fields, Schema


class ScoresSchema(Schema):
    class Meta:
        ordered = True

    id = fields.Int(dump_only=True)
    score = fields.Int(required = True)
    quiz_id = fields.Int(required=True)
    no_of_questions = fields.Int(required=True)
    date_taken = fields.Date(required=True)
    user_id = fields.Int(required=True)