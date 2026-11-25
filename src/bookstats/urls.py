from django.urls import path

from . import views

urlpatterns = [
    path("", views.index, name="index"),
    path("api/gender", views.api_gender, name="API Gender")
]
