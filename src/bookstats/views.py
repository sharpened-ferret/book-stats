from django.core import serializers
from django.shortcuts import render
from django.db.models import Count, F
from django.http import JsonResponse
from .models import Book

def index(request):
    books = Book.objects.all().prefetch_related()
    return render(request, 'index.html', {'books' : books})

def api_gender(request):
    data = Book.objects.values(gender_label=F("author__gender__label")) \
        .annotate(count=Count('gender_label')) \
        .prefetch_related()
    return_data = {}
    for g in data:
        return_data[g['gender_label']] = g['count']
    return JsonResponse(return_data, safe=False)

def api_books_first_published(request):
    data = Book.objects.values("id", "title", "first_published").order_by("first_published")
    return JsonResponse(list(data), safe=False)

def api_books_country(request):
    data = Book.objects.values(country=F("author__country")).annotate(count=Count('country'))
    return JsonResponse(list(data), safe=False)

def api_books_genre(request):
    data = Book.objects.values(name=F("genre__name")).annotate(count=Count('name')).order_by('-count').prefetch_related()
    return JsonResponse(list(data), safe=False)
