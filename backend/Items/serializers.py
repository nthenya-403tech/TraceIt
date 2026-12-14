from rest_framework import serializers
from .models import Item


class ItemSerializer(serializers.ModelSerializer):
    reported_by = serializers.ReadOnlyField(source='reported_by.username')

    class Meta:
        model = Item
        fields = '__all__'
        read_only_fields = ['reported_by', 'created_at', 'updated_at']

    def validate(self, attrs):
        request = self.context.get('request')

        if request and request.user.is_authenticated:
            duplicate = Item.objects.filter(
                reported_by=request.user,
                title__iexact=attrs.get('title'),
                category=attrs.get('category'),
                location__iexact=attrs.get('location'),
                date_lost_found=attrs.get('date_lost_found'),
                status=attrs.get('status')
            )

            if self.instance:
                duplicate = duplicate.exclude(pk=self.instance.pk)

            if duplicate.exists():
                raise serializers.ValidationError(
                    "You have already reported this item. Please check your previous reports."
                )

        return attrs