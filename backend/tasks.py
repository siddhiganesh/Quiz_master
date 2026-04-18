from celery import shared_task
import time
from models.user import Score, User
import datetime
import csv
import os
# from utils import format_report


@shared_task(ignore_results = False, name = "download_csv_report")
def csv_report():
    static_dir = "static"
    os.makedirs(static_dir, exist_ok=True)

    timestamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    csv_file_name = f"scores_{timestamp}.csv"
    csv_file_path = os.path.join(static_dir, csv_file_name)

    with open(csv_file_path, 'w', newline="", encoding='utf-8-sig') as csv_file:
        writer = csv.writer(csv_file, delimiter=',') 
        writer.writerow(["id", "score", "quiz_id", "no_of_questions", "date_taken"])

        sr_no = 1
        scores = Score.query.all()
        for score in scores:
            writer.writerow([score.id, score.score, score.quiz_id, score.no_of_questions, score.date_taken])

    return csv_file_name  

# @shared_task(ignore_results = False, name = "monthly_report")
# def monthly_report():
#     users  = User.query.all()
#     for user in users[1:]:
#         user_data = {}
#         user_data['fullname'] = user.fullname
#         user_data['email'] = user.email
#         user_scores = []
#         for score in user.scores:
#             this_score = {}
#             this_score['score'] = score.score
#             this_score['quiz_id'] = score.quiz_id
#             this_score['no_of_questions'] = score.no_of_questions
#             this_score['date_taken'] = score.date_taken
#             user_scores.append(this_score)
        
#         user_data['scores'] = user_scores
#         message = format_report('static/mail_details', user_data)
#         send_email(user.email, subject = 'monthly scores', message = message)
#     return "Monthly report sent"

# @shared_task(ignore_results = False, name = "new_quiz")
# def new_quiz_report():
#     return "New quiz report sent"