nginx
cd src
python3 manage.py collectstatic
gunicorn --env DJANGO_SETTINGS_MODULE=core.settings --workers=2 -b=0.0.0.0:8000 core.wsgi
