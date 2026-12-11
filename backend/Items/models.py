from django.db import models
from django.contrib.auth.models import User
# Create your models here.
class Item(models.Model):
    ITEM_STATUS = [
        ('LOST', 'Lost'),
        ('FOUND', 'Found'),
        ('CLAIMED', 'Claimed'),
        ('RETURNED', 'Returned')
    ]
    CATEGORY_CHOICES = [
        ('ELECTRONICS', 'Electronics'),
        ('CLOTHING', 'Clothing'),
        ('ACCESSORIES', 'Accessories'),
        ('DOCUMENTS', 'Documents'),
        ('OTHER', 'Other')
    ]
    title = models.CharField(max_length=100)
    description = models.TextField()
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='OTHER')
    location = models.CharField(max_length=100)
    date_lost_found = models.DateField()
    image = models.ImageField(upload_to='item_images/', blank=True, null=True)
    reported_by = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reported_items')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    status = models.CharField(max_length=20, choices=ITEM_STATUS, default='LOST')
    def __str__(self):
        return self.title