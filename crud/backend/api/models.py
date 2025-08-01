from django.db import models
from .constants import CATEGORY_CHOICES

class Product(models.Model):
    name = models.CharField(max_length=255)
    description= models.TextField(blank=True)
    category = models.CharField(max_length = 20, choices = CATEGORY_CHOICES, default='outdoor')
    price = models.DecimalField(max_digits=10, decimal_places=2)
    quantity = models.IntegerField(default=0)

    def __str__(self):
        return self.name