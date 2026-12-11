from django.db.migrations import serializer
from django.shortcuts import render
from rest_framework import generics, permissions
from .models import Claim
from .serializers import ClaimReviewSerializer, ClaimSerializer
from Notifications.models import Notification
# Create your views here.
class ClaimListCreateView(generics.ListCreateAPIView):
    queryset = Claim.objects.all()
    serializer_class = ClaimSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Claim.objects.filter(claimant=self.request.user).order_by('-created_at')

    def perform_create(self, serializer):
        claim = serializer.save(claimant=self.request.user)

        Notification.objects.create(
            recipient=claim.item.reported_by,
            claim=claim,
            notification_type='CLAIM_RECEIVED',
            message=f"Someone has submitted a claim for your item: {claim.item.title}."
        )
class ReceivedClaimsView(generics.ListAPIView):
    serializer_class = ClaimSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Claim.objects.filter(
            item__reported_by=self.request.user
        ).order_by('-created_at')

class ClaimDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Claim.objects.all()
    serializer_class = ClaimSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Claim.objects.filter(claimant=self.request.user)        

class ClaimReviewView(generics.UpdateAPIView):
    serializer_class = ClaimReviewSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Claim.objects.filter(
            item__reported_by=self.request.user,
            status='PENDING'
        )    

    def perform_update(self, serializer):
        claim = serializer.save()

        if claim.status == 'APPROVED':
            item = claim.item
            item.status = 'CLAIMED'
            item.save(update_fields=['status', 'updated_at'])

            message = f"Your claim for {item.title} has been approved."
            notification_type = 'CLAIM_APPROVED'

        else:
            message = f"Your claim for {claim.item.title} has been rejected."
            notification_type = 'CLAIM_REJECTED'

        Notification.objects.create(
            recipient=claim.claimant,
            claim=claim,
            notification_type=notification_type,
            message=message
        )