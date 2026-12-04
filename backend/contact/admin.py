from django.contrib import admin
from django.db.models import Count
from .models import ContactEnquiry


@admin.register(ContactEnquiry)
class ContactEnquiryAdmin(admin.ModelAdmin):

    list_display = (
        'name',
        'email',
        'phone',
        'service',
        'status',
        'created_at',
    )

    list_display_links = ('name',)

    list_filter = ('status', 'service', 'created_at')

    search_fields = ('name', 'email', 'phone', 'message')

    readonly_fields = ('created_at',)

    list_editable = ('status',)

    list_per_page = 20

    ordering = ('-created_at',)

    actions = ['mark_as_in_progress', 'mark_as_completed']

    @admin.action(description="Mark selected enquiries as In Progress")
    def mark_as_in_progress(self, request, queryset):
        queryset.update(status='In Progress')

    @admin.action(description="Mark selected enquiries as Completed")
    def mark_as_completed(self, request, queryset):
        queryset.update(status='Completed')

admin.site.site_header = "ENOVA CONSULTANT | Administration"
admin.site.site_title = "ENOVA Admin Portal"
admin.site.index_title = "Welcome to ENOVA Dashboard"