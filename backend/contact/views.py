
import json
import logging
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

from rest_framework import generics
from rest_framework.permissions import AllowAny
from django.conf import settings

from .models import ContactEnquiry
from .serializers import ContactEnquirySerializer

logger = logging.getLogger(__name__)


class ContactEnquiryCreateView(generics.CreateAPIView):
    queryset = ContactEnquiry.objects.all()
    serializer_class = ContactEnquirySerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        enquiry = serializer.save()

        subject = f"New ENOVA Enquiry - {enquiry.name}"

        message = f"""
New enquiry from ENOVA Consultant website.

Customer Details:

Name: {enquiry.name}
Email: {enquiry.email}
Phone: {enquiry.phone}
Interested Service: {enquiry.service}

Message:
{enquiry.message}

Received At: {enquiry.created_at}
"""

        payload = {
            "from": "ENOVA Consultant <notifications@enovaconsultant.com>",
            "to": [settings.ENQUIRY_NOTIFICATION_EMAIL],
            "reply_to": enquiry.email,
            "subject": subject,
            "text": message,
        }

        try:
            api_request = Request(
                "https://api.resend.com/emails",
                data=json.dumps(payload).encode("utf-8"),
                headers={
                    "Authorization": f"Bearer {settings.RESEND_API_KEY}",
                    "Content-Type": "application/json",
                },
                method="POST",
            )

            with urlopen(api_request, timeout=10) as response:
                logger.info(
                    "Resend email sent. Status: %s",
                    response.status,
                )

        except (HTTPError, URLError, TimeoutError, Exception):
            logger.exception("Resend email notification failed")
