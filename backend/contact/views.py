
from rest_framework import generics
from rest_framework.permissions import AllowAny
from django.core.mail import send_mail
from django.conf import settings

from .models import ContactEnquiry
from .serializers import ContactEnquirySerializer


class ContactEnquiryCreateView(generics.CreateAPIView):
    queryset = ContactEnquiry.objects.all()
    serializer_class = ContactEnquirySerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        enquiry = serializer.save()

        subject = f"New ENOVA Enquiry - {enquiry.name}"

        message = f"""
You have received a new enquiry from ENOVA Consultant website.

Customer Details:

Name: {enquiry.name}
Email: {enquiry.email}
Phone: {enquiry.phone}
Interested Service: {enquiry.service}

Message:
{enquiry.message}

Received At: {enquiry.created_at}
"""

        try:
            send_mail(
                subject,
                message,
                settings.DEFAULT_FROM_EMAIL,
                [settings.ENQUIRY_NOTIFICATION_EMAIL],
                fail_silently=False,
            )
        except Exception:
            import logging
            logging.getLogger(__name__).exception(
                "Failed to send enquiry notification email"
            )
