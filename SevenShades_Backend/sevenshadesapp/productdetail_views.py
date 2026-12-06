from django.shortcuts import render
from django.http.response import JsonResponse
from rest_framework.parsers import JSONParser
from rest_framework import status
from sevenshadesapp.models import ProductDetail,Product,Brand
from sevenshadesapp.serializer import ProductDetailSerializer,ProductDetailGetSerializer,Product,ProductGetSerializer,BrandSerializer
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



@api_view(['GET','POST','DELETE'])
def ProductDetail_Submit(request):  # This API is called by "axios", result is returned by "axios"
    
    try:
        if request.method=='POST':
            data=_plain_data(request)
            data['icon'] = Upload_Files(request.FILES)
            productdetail_serializer=ProductDetailSerializer(data=data) #input data by user via 'react' is set to 'data' 

            if(productdetail_serializer.is_valid()):  #checking data entered is valid or not
               productdetail_serializer.save()       #then data is saved
               return JsonResponse({"message":'Product Detail Submitted Successfully',"status":True},safe=False) 
            else:
                print("Validation errors:",productdetail_serializer.errors)
                return JsonResponse({"message":'Fail To Submit',"status":False},safe=False)
        return JsonResponse({"message":'Fail To Submit',"status":False},safe=False)
    
    except Exception as e:
        print("Error submit:",e)
        return JsonResponse({"message":'Fail To Submit Product Detail',"status":False},safe=False)

@api_view(['GET','POST','DELETE'])
def ProductDetail_List(request):  # This API is called by "axios", result is returned by "axios"
    
    try:
        if request.method=='GET':
            productdetail_list=ProductDetail.objects.all() 
            productdetail_serializer_list=ProductDetailGetSerializer(productdetail_list,many=True)
            return JsonResponse({"data":productdetail_serializer_list.data,"status":True},safe=False)

        else:
            return JsonResponse({"data":[],"status":False},safe=False)
    
    except Exception as e:
        print("Error submit:",e)
        return JsonResponse({"data":[],"status":False},safe=False)

@api_view(['GET','POST','DELETE'])
def EditProductDetail_Icon(request):  # This API is called by "axios", result is returned by "axios"
    
    try:
        if request.method=='POST':
            productdetail_data=ProductDetail.objects.get(pk=request.data['id'])
            filenames=Upload_Files(request.FILES)
            if not filenames:
                return JsonResponse({"message":'No image uploaded',"status":False},safe=False)
            productdetail_data.icon=filenames #new icon(s) saved to static/ and names stored in 'icon' field
            productdetail_data.save()
            return JsonResponse({"message":'Product Detail Icon Upated Successfully',"status":True},safe=False) 
        else:
            return JsonResponse({"message":'Fail To update icon',"status":False},safe=False)
    
    except Exception as e:
        print("Error submit:",e)
        return JsonResponse({"message":'Fail To update product detail Icon',"status":False},safe=False)

@api_view(['GET','POST','DELETE'])
def EditProductDetail_Data(request):    
    try:
        if request.method=='POST':
            productdetail_data=ProductDetail.objects.get(pk=request.data['id']) 
            productdetail_data.maincategoryid_id=request.data['maincategoryid']
            productdetail_data.subcategoryid_id=request.data['subcategoryid']
            productdetail_data.brandid_id=request.data['brandid']
            productdetail_data.productid_id=request.data['productid']

            productdetail_data.productsubname=request.data['productsubname']
            productdetail_data.productsubdescription=request.data['productsubdescription']

            productdetail_data.qty=request.data['qty']
            productdetail_data.price=request.data['price']
            productdetail_data.color=request.data['color']
            productdetail_data.size=request.data['size']

            productdetail_data.offerprice=request.data['offerprice']
            productdetail_data.offertype=request.data['offertype']

            productdetail_data.save()
            return JsonResponse({"message":'Product Detail Data Upated Successfully',"status":True},safe=False)
        else:
            return JsonResponse({"message":'Fail To update Data',"status":False},safe=False)
    
    except Exception as e:
        print("Error submit:",e)
        return JsonResponse({"message":'Fail To update Product Detail Data',"status":False},safe=False)

@api_view(['GET','POST','DELETE'])
def DeleteProductDetail_Data(request):
    
    try:
        if request.method=='POST':
            productdetail_data=ProductDetail.objects.get(pk=request.data['id'])
            productdetail_data.delete()
            return JsonResponse({"message":'Product Detail Deleted Successfully',"status":True},safe=False)
        else:
            return JsonResponse({"message":'Fail To delete Data',"status":False},safe=False)
    
    except Exception as e:
        print("Error submit:",e)
        return JsonResponse({"message":'Fail To delete Product Detail Data',"status":False},safe=False) 












#For Getting Brand DD 
@api_view(['GET','POST','DELETE'])
def productdetail_brand_list_by_productid(request):
 try:
    if request.method=='POST':
        pid=request.data['productid']
        brand_list=Product.objects.all().filter(id=pid)
        brand_list_Serializer=ProductGetSerializer(brand_list,many=True)
        return JsonResponse({"data":brand_list_Serializer.data,"status":True},safe=False)
    else:
            return JsonResponse({"data":[],"status":False},safe=False)
 except Exception as e:
    print ("Error submit:",e)
    return JsonResponse({"data":[],"status":False},safe=False)
 
#For Getting Product DD 
@api_view(['GET','POST','DELETE'])
def productdetail_product_list_by_subcategoryid(request):
 try:
    if request.method=='POST':
        sid=request.data['subcategoryid']
        print("SIIIIIIId",sid)
        product_list=Product.objects.all().filter(subcategoryid_id=sid)
        product_list_Serializer=ProductGetSerializer(product_list,many=True)
        print("xxxxxxxxxxxxxxxx",product_list_Serializer.data)
        return JsonResponse({"data":product_list_Serializer.data,"status":True},safe=False)
    else:
            return JsonResponse({"data":[],"status":False},safe=False)
 except Exception as e:
    print ("Error submit:",e)
    return JsonResponse({"data":[],"status":False},safe=False) 
           