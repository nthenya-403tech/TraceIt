from rest_framework import serializers
from .models import Claim


class ClaimSerializer(serializers.ModelSerializer):
    claimant = serializers.ReadOnlyField(
        source='claimant.username'
    )

    class Meta:
        model = Claim
        fields = '__all__'
        read_only_fields = [
            'claimant',
            'status',
            'created_at'
        ]

class ClaimReviewSerializer(serializers.ModelSerializer):

    class Meta:
        model = Claim
        fields = ['status']

    def validate_status(self, value):
        if value not in ['APPROVED', 'REJECTED']:
            raise serializers.ValidationError(
                "Status must be APPROVED or REJECTED."
            )
        return value
