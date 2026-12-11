"""
URL configuration for TraceIt project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from .views import ClaimListCreateView, ClaimDetailView, ClaimReviewView, ReceivedClaimsView

urlpatterns = [
    path('', ClaimListCreateView.as_view(), name='claim-list-create'),
    path('<int:pk>/', ClaimDetailView.as_view(), name='claim-detail'),
    path('<int:pk>/review/', ClaimReviewView.as_view(), name='claim-review'),
    path('received/', ReceivedClaimsView.as_view(), name='received-claims'),
]
