from django.db import models

class Buyer(models.Model):
    company = models.CharField(max_length=200)
    email = models.EmailField(unique=True)
    website = models.URLField(blank=True, null=True)
    country = models.CharField(max_length=100, blank=True)
    status = models.CharField(max_length=50, default="Pending")

    def __str__(self):
        return self.company