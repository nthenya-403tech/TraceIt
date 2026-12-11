from django.db import models
from django.contrib.auth.models import User
from Items.models import Item
# Create your models here.
class Claim(models.Model):
    CLAIM_STATUS = [
        ('PENDING', 'Pending'),
        ('APPROVED', 'Approved'),
        ('REJECTED', 'Rejected')
    ]
    item = models.ForeignKey(Item, on_delete=models.CASCADE, related_name='claims')
    claimant = models.ForeignKey(User, on_delete=models.CASCADE, related_name='claims')
    status = models.CharField(max_length=20, choices=CLAIM_STATUS, default='PENDING')
    explanation = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    def __str__(self):
        return f"Claim by {self.claimant.username} for {self.item.title}"