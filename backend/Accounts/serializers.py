from rest_framework import serializers
from django.contrib.auth.models import User
from .models import StudentProfile


class RegistrationSerializer(serializers.ModelSerializer):

    student_id = serializers.CharField(write_only=True)
    phone_number = serializers.CharField(write_only=True)
    university = serializers.CharField(write_only=True)
    password = serializers.CharField(write_only=True)
    year = serializers.IntegerField(write_only=True)

    class Meta:
        model = User
        fields = [
            'username',
            'first_name',
            'last_name',
            'email',
            'password',
            'student_id',
            'phone_number',
            'university',
            'year',
        ]

    def create(self, validated_data):

        student_id = validated_data.pop('student_id')
        phone_number = validated_data.pop('phone_number')
        university = validated_data.pop('university')
        year = validated_data.pop('year')
        user = User.objects.create_user(**validated_data)

        StudentProfile.objects.create(
            user=user,
            student_id=student_id,
            phone_number=phone_number,
            university=university,
            year=year
        )

        return user