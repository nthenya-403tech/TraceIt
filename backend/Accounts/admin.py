from django.contrib import admin
from .models import StudentProfile
# Register your models here.
@admin.register(StudentProfile)
class StudentProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'student_id', 'phone_number', 'university', 'course', 'year', 'created_at')
    search_fields = ('user__username', 'student_id', 'phone_number', 'university', 'course')
    list_filter = ('university', 'course', 'year')