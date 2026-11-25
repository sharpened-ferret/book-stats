from django.shortcuts import render
from django.db.models import Count, F
from django.http import JsonResponse
from .models import Book

def index(request):
    books = Book.objects.all().prefetch_related()
    return render(request, 'index.html', {'books' : books})

def api_gender(request):
    query_set = Book.objects.values(gender_label=F("author__gender__label")) \
        .annotate(count=Count('gender_label')) \
        .prefetch_related()
    return_data = {}
    for g in query_set:
        return_data[g['gender_label']] = g['count']
    return JsonResponse(return_data, safe=False)
