from django.db import models

class Genre(models.Model):
    def __str__(self):
        return self.name
    name = models.TextField()

class Gender(models.Model):
    def __str__(self):
        return self.label
    label = models.TextField()

class Author(models.Model):
    def __str__(self):
        return self.name

    name = models.TextField()
    gender = models.ForeignKey(Gender, on_delete=models.DO_NOTHING, blank=True, null=True)
    country = models.TextField(blank=True, null=True)
    # Stores notes on location interpretation where required (e.g. where national borders have changed)
    location_note = models.TextField(blank=True, null=True)

    # Note: Consider moving to a DBMS with GIS support and using a point field
    location_lat = models.DecimalField(max_digits=22, decimal_places=16, blank=True, null=True)
    location_lon = models.DecimalField(max_digits=22, decimal_places=16, blank=True, null=True)

class Book(models.Model):
    def __str__(self):
        return self.title
    title = models.TextField()
    author = models.ManyToManyField(Author)

    # This is intended to be representative, since it will vary depending on edition
    page_count = models.IntegerField()

    # The original publication year of the book
    first_published = models.IntegerField()

    # Stores an ISBN for an edition of the book
    # Stored to fetch additional metadata
    isbn = models.TextField(blank=True, null=True)

    genre = models.ManyToManyField(Genre)
