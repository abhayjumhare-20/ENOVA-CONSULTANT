from .models import ContactEnquiry


def enquiry_stats(request):
    return {
        'total_enquiries': ContactEnquiry.objects.count(),
        'new_enquiries': ContactEnquiry.objects.filter(status='New').count(),
        'in_progress_enquiries': ContactEnquiry.objects.filter(status='In Progress').count(),
        'completed_enquiries': ContactEnquiry.objects.filter(status='Completed').count(),

        'recent_enquiries': ContactEnquiry.objects.order_by('-created_at')[:5],
    }