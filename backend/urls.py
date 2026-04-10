from django.contrib import admin
from django.urls import path
from django.conf import settings
from django.conf.urls.static import static
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from authentication import views  # Ensure 'authentication' app exists

urlpatterns = [
    path('admin/', admin.site.urls),
    
    # Project 1: Login
    path('api/login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    
    # Project 2: AI Form
    path('api/form-submit/', views.save_form_data, name='form-submit'),
    
    # Project 3: Optimized Search
    path('api/search/', views.ProductSearchView.as_view(), name='product-search'),
    
    # Project 4: AI Chat Module
    path('api/chat/', views.ai_chat, name='ai_chat'),
    path('api/chat-history/', views.get_chat_history, name='chat_history'),
]

# Only serves media files during development
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
