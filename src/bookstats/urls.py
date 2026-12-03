from django.urls import path

from . import views

urlpatterns = [
    path("", views.index, name="index"),
    path("api/gender", views.api_gender),
    path("api/books/first_published", views.api_books_first_published),
    path("api/books/country", views.api_books_country),
    path("api/books/genre", views.api_books_genre)
]
