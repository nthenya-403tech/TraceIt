from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import permissions
from Items.models import Item
from Items.serializers import ItemSerializer
from Claims.models import Claim

# Create your views here
class DashboardStatsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):

        stats = {
            'total_lost_items': Item.objects.filter(status='LOST').count(),
            'total_found_items': Item.objects.filter(status='FOUND').count(),
            'total_claimed_items': Item.objects.filter(status='CLAIMED').count(),
            'total_returned_items': Item.objects.filter(status='RETURNED').count(),
            'total_pending_claims': Claim.objects.filter(status='PENDING').count(),
        }

        recent_items = Item.objects.all().order_by('-created_at')[:5]

        stats['recent_items'] = ItemSerializer(
            recent_items,
            many=True,
            context={'request': request}
        ).data

        return Response(stats)