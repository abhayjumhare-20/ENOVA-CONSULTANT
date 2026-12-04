from django.db import models


class ContactEnquiry(models.Model):
    STATUS_CHOICES = [
    ('New', 'New'),
    ('In Progress', 'In Progress'),
    ('Completed', 'Completed'),
]
    name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True)
    service = models.CharField(max_length=150, blank=True)
    message = models.TextField()
    status = models.CharField(
    max_length=20,
    choices=STATUS_CHOICES,
    default='New'
)
    created_at = models.DateTimeField(auto_now_add=True)
    

    def __str__(self):
        return f"{self.name} - {self.email}"

    class Meta:
        ordering = ['-created_at']
        verbose_name = "Contact Enquiry"
        verbose_name_plural = "Contact Enquiries"
