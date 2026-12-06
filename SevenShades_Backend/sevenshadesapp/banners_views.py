from django.shortcuts import render
from django.http.response import JsonResponse
from rest_framework.parsers import JSONParser
from rest_framework import status
from django.shortcuts import render
from  sevenshadesapp.models import Banners
from sevenshadesapp.serializer import BannersSerializer
from rest_framework.decorators import api_view
import os
from django.core.files.storage import default_storage

# Create your views here.

def Upload_Files(files):
    """Save every uploaded 'icon' file into static/ and return the stored names, comma separated."""
    iconname=[]
    for uploaded_file in files.getlist('icon'):
            file_path = default_storage.save('static/' + uploaded_file.name, uploaded_file)
            # storage may rename the file to avoid collisions, so keep the name it actually used
            iconname.append(os.path.basename(file_path))
    return ",".join(iconname)


def _plain_data(request):
    """request.data is an immutable QueryDict for multipart posts; return a mutable plain dict."""
    try:
        return {key: request.data.get(key) for key in request.data.keys()}
    except AttributeError:
        return dict(request.data)

@api_view(['GET', 'POST', 'DELETE'])
def Banners_Submit(request):
 try:
   if request.method=='POST':
    data=_plain_data(request)
    data['icon'] = Upload_Files(request.FILES)
    banners_serializer=BannersSerializer(data=data)
    if(banners_serializer.is_valid()):
      banners_serializer.save()
      return JsonResponse({"message":'Banners Submitted Successfully',"status":True},safe=False)
    print("Validation errors:",banners_serializer.errors)
   return JsonResponse({"message":'Fail to  submit Banners',"status":False},safe=False)
 except Exception as e:
    print("Error submit:",e)
    return JsonResponse({"message":'Fail to  submit banners',"status":False},safe=False)
