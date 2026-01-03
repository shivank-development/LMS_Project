from rest_framework import serializers
from .models import Course, Chapter, Enrollment
from accounts.models import User

class ChapterSerializer(serializers.ModelSerializer):
    class Meta:
        model = Chapter
        fields = '__all__'

class CourseSerializer(serializers.ModelSerializer):
    mentor_name = serializers.ReadOnlyField(source='mentor.username')
    chapter_count = serializers.SerializerMethodField()

    class Meta:
        model = Course
        fields = ('id', 'title', 'description', 'mentor', 'mentor_name', 'chapter_count', 'created_at')
        read_only_fields = ('mentor',)

    def get_chapter_count(self, obj):
        return obj.chapters.count()

class CourseDetailSerializer(serializers.ModelSerializer):
    chapters = ChapterSerializer(many=True, read_only=True)
    mentor_name = serializers.ReadOnlyField(source='mentor.username')

    class Meta:
        model = Course
        fields = ('id', 'title', 'description', 'mentor', 'mentor_name', 'chapters', 'created_at')
