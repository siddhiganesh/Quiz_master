from celery import Celery, Task
from tasks import csv_report

def celery_init_app(app):
    class FlaskTask(Task):
        def __call__(self, *args: object, **kwargs: object):
            with app.app_context():
                return self.run(*args, **kwargs)

    celery_app = Celery(app.name, task_cls=FlaskTask)
    celery_app.config_from_object(app.config["CELERY"])
    celery_app.autodiscover_tasks(['app.tasks'])
    celery_app.conf.update(
        include=['tasks']  # explicitly include tasks.py
    )


    celery_app.set_default()
    app.extensions["celery"] = celery_app
    return celery_app