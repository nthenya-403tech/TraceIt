
from rest_framework import serializers
from .models import Item


class ItemSerializer(serializers.ModelSerializer):

    reported_by = serializers.ReadOnlyField(
        source='reported_by.username'
    )

    class Meta:
        model = Item
        fields = '__all__'
        read_only_fields = [
            'reported_by',
            'created_at',
            'updated_at'
        ]