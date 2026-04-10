from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import UserViewSet, OrganizationSettingsView

router = DefaultRouter()
router.register(r'', UserViewSet)

urlpatterns = [
    path('organization-settings/', OrganizationSettingsView.as_view(), name='organization-settings'),
    path('', include(router.urls)),
]
