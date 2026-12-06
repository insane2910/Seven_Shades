"""Load a demo catalog (categories, brands, products, variants, banners) built from the
images that ship in static/, plus a default admin and a demo customer.

    python manage.py seed_demo           # add demo data (skips if a catalog already exists)
    python manage.py seed_demo --reset   # wipe catalog tables first, then load demo data

Users, addresses and admin accounts are never deleted.
"""
from django.core.management.base import BaseCommand
from django.db import transaction

from sevenshadesapp.models import (AdminLogin, Banners, Brand, MainCategory, Product,
                                   ProductDetail, SubCategory, Users)

BANNERS = ["1.webp", "2.webp", "3.webp", "4.webp", "5.webp", "6.webp"]

MAIN_CATEGORIES = {"Men": "MEN.webp", "Women": "Women.webp"}

SUBCATEGORIES = [
    ("Men", "Shirts", "check.webp"),
    ("Men", "Jeans", "jeans.webp"),
    ("Men", "Jackets", "l4.png"),
    ("Men", "Shoes", "ad1.png"),
    ("Men", "Accessories", "ae1.png"),
    ("Women", "Dresses", "Dress.webp"),
    ("Women", "Tops", "Women_47YTrek.webp"),
    ("Women", "Boots", "Boots.webp"),
    ("Women", "Sneakers", "Women_Shoes.webp"),
]

BRANDS = {
    "Adidas": "adidas.png", "Nike": "nike.png", "Levi's": "levis.png", "Lee": "lee.png",
    "Calvin Klein": "CalvinKlein.png", "Armani Exchange": "armaniexchange.png",
    "Dr. Martens": "drmartins.png", "Herschel": "Herschel.png", "Pepe Jeans": "pepe.jpeg",
    "Puma": "puma.png", "Collusion": "collision.png", "Red Tape": "rt.png",
    "Skechers": "sk.png", "Tommy Hilfiger": "tb1.png", "Red Chief": "rc.png",
}

# (main, sub, brand, name, description, cover, [variants])
# variant: (subname, description, qty, price, offerprice, color, size, offertype, "img1,img2,...")
PRODUCTS = [
    ("Men", "Shirts", "Collusion", "Striped Revere Collar Shirt", "Relaxed short-sleeve shirt with a revere collar.", "blue.webp", [
        ("Relaxed fit, cotton", "Soft cotton, boxy fit, camp collar.", 40, 1999, 1499, "Blue/White", "S,M,L,XL", "Flat 25% off", "blue.webp,blue1.webp,blue2.webp,blue3.webp")]),
    ("Men", "Shirts", "Calvin Klein", "Pink Oxford Shirt", "Classic long-sleeve oxford shirt.", "check.webp", [
        ("Slim fit, button-down", "Crisp oxford weave with button-down collar.", 25, 3499, 2799, "Pink", "S,M,L,XL", "Season sale", "check.webp,check1.webp,check2.webp,check3.webp")]),
    ("Men", "Shirts", "Tommy Hilfiger", "Blue Oxford Shirt", "Everyday oversized oxford shirt.", "shirt.webp", [
        ("Oversized fit", "Dropped shoulders, longline hem.", 30, 2999, 0, "Light Blue", "M,L,XL", "", "shirt.webp,shirt1.webp,shirt2.webp,shirt3.webp")]),
    ("Men", "Shirts", "Pepe Jeans", "Floral Print Shirt", "Bold floral print short-sleeve shirt.", "men1.webp", [
        ("Regular fit, viscose", "Lightweight viscose, relaxed fit.", 18, 2499, 1799, "Multi", "S,M,L", "Flat 28% off", "men1.webp,men1_KNFHsR5.webp,men.jpg")]),
    ("Men", "Jeans", "Levi's", "Baggy Fit Jeans", "Vintage wash baggy jeans.", "jeans.webp", [
        ("Baggy, mid wash", "Rigid denim, five-pocket styling.", 50, 3999, 2999, "Mid Blue", "30,32,34,36", "Flat 25% off", "jeans.webp,jeans1.webp,jeans2.webp,jeans3.webp,jeans4.webp")]),
    ("Men", "Jeans", "Calvin Klein", "Wide Leg Jeans", "Light wash wide-leg jeans.", "ck2.png", [
        ("Wide leg, light wash", "90s inspired wide leg.", 22, 4999, 3999, "Light Blue", "30,32,34", "Season sale", "ck2.png,ck1.png,ck3.png")]),
    ("Men", "Jeans", "Lee", "Slim Tapered Jeans", "Slim tapered stretch jeans.", "lv1.webp", [
        ("Slim tapered, stretch", "Comfort stretch denim.", 35, 2799, 0, "Indigo", "30,32,34,36", "", "lv1.webp,lv2.webp")]),
    ("Men", "Jeans", "Collusion", "Wide Leg Trousers", "Washed wide leg trousers.", "j.webp", [
        ("Wide leg, washed", "Heavy cotton twill, washed finish.", 20, 2299, 1599, "Khaki", "S,M,L", "Flat 30% off", "j.webp,j1.webp,j2.webp,j3.webp")]),
    ("Men", "Jackets", "Armani Exchange", "Quilted Jacket", "Diamond quilted jacket with cord collar.", "l1.png", [
        ("Regular fit, quilted", "Lightweight padding, cord collar.", 15, 8999, 6999, "Black", "S,M,L,XL", "Flat 22% off", "l1.png,l2.png,l3.png,l4.png,l5.png")]),
    ("Men", "Jackets", "Pepe Jeans", "Black Wax Jacket", "Waxed cotton field jacket.", "pp4.png", [
        ("Waxed cotton", "Weather resistant waxed finish.", 12, 7499, 0, "Black", "M,L,XL", "", "pp4.png,pp2.png,pp3.png,rv2.png")]),
    ("Men", "Shoes", "Adidas", "Samba OG", "Iconic terrace trainers.", "ad1.png", [
        ("White / Burgundy", "Leather upper, gum sole.", 40, 10999, 9499, "White", "7,8,9,10", "Launch offer", "ad1.png,ad1_4jPFYGz.png,ad3.png"),
        ("Green suede", "Suede upper, gum sole.", 20, 9999, 0, "Green", "7,8,9,10", "", "ad2.png,ad1.png")]),
    ("Men", "Shoes", "Nike", "Jordan Retro Pack", "Two-pair Jordan retro sneaker pack.", "nk1.png", [
        ("Low & mid", "Premium leather, Air cushioning.", 10, 15999, 13999, "Multi", "8,9,10", "Flat 12% off", "nk1.png,nk2.png")]),
    ("Men", "Shoes", "Dr. Martens", "Adrian Tassel Loafer", "Smooth leather tassel loafer.", "dm1.png", [
        ("Smooth leather", "Goodyear welted, air-cushioned sole.", 14, 14999, 0, "Black", "7,8,9,10", "", "dm1.png,dm2.png,dm3.png")]),
    ("Men", "Shoes", "Red Tape", "Formal Derby Shoes", "Classic lace-up derby.", "rt1.webp", [
        ("Genuine leather", "Cushioned insole.", 30, 3999, 1999, "Black", "7,8,9,10,11", "Flat 50% off", "rt1.webp,rt2.webp")]),
    ("Men", "Shoes", "Skechers", "Go Run Sneakers", "Lightweight running shoes.", "shoes.webp", [
        ("Knit upper", "Responsive foam midsole.", 28, 6999, 5599, "White", "7,8,9,10", "Flat 20% off", "shoes.webp,shoes_AhANTDp.webp,shoes_WXiTYfz.webp")]),
    ("Men", "Accessories", "Armani Exchange", "Leather Wallet", "Embossed leather card wallet.", "ae1.png", [
        ("Bi-fold, gift box", "Genuine leather, gift boxed with key ring.", 25, 4999, 3999, "Black", "One Size", "Gift offer", "ae1.png,ae2.png,ae3.png")]),
    ("Men", "Accessories", "Herschel", "Classic Backpack", "Everyday backpack with laptop sleeve.", "hs1.png", [
        ("Camo / Blush", "Water resistant, 20L.", 18, 5999, 4999, "Camo", "One Size", "Flat 16% off", "hs1.png,hs3.png")]),
    ("Women", "Dresses", "Calvin Klein", "Black Maxi Coat Dress", "Long sleeve maxi dress.", "Dress.webp", [
        ("Maxi, fitted waist", "Flowing skirt, fitted bodice.", 15, 5999, 4499, "Black", "XS,S,M,L", "Flat 25% off", "Dress.webp,Dress_PqHKpxf.webp")]),
    ("Women", "Dresses", "Tommy Hilfiger", "Blue Satin Dress", "Draped one-shoulder satin dress.", "Women.webp", [
        ("Satin, draped", "Statement shoulder, midi length.", 12, 6999, 0, "Blue", "XS,S,M,L", "", "Women.webp,Women_5ZGWBxn.webp,Women_qJahOTS.webp")]),
    ("Women", "Tops", "Pepe Jeans", "Classic Crew Tee & Jeggings", "Everyday crew neck tee with jeggings.", "Women_47YTrek.webp", [
        ("Regular fit tee", "Soft cotton jersey.", 40, 1499, 999, "Blue/Black", "XS,S,M,L", "Flat 33% off", "Women_47YTrek.webp,Women_8qjZVuK.webp")]),
    ("Women", "Boots", "Dr. Martens", "Knee High Platform Boots", "Patent knee-high platform boots.", "Boots.webp", [
        ("Patent, platform", "Chunky sole, side zip.", 10, 12999, 10999, "Black", "4,5,6,7", "Flat 15% off", "Boots.webp,Boots_07D5P6T.webp,Boots_2y8GoNS.webp")]),
    ("Women", "Sneakers", "Puma", "Retro Court Sneakers", "Chunky retro court sneakers.", "Women_Shoes.webp", [
        ("Leather, suede panels", "Padded collar, rubber cupsole.", 24, 5999, 4799, "White/Khaki", "4,5,6,7", "Flat 20% off", "Women_Shoes.webp,Women Shoes.webp")]),
]


class Command(BaseCommand):
    help = "Load the SevenShades demo catalog"

    def add_arguments(self, parser):
        parser.add_argument("--reset", action="store_true", help="delete existing catalog data first")

    @transaction.atomic
    def handle(self, *args, **opts):
        if opts["reset"]:
            for model in (ProductDetail, Product, SubCategory, Brand, MainCategory, Banners):
                model.objects.all().delete()
        elif Product.objects.exists():
            self.stdout.write(self.style.WARNING("Catalog already has products; use --reset to reload."))
            return

        Banners.objects.create(bannerdescription="Home page banners", icon=",".join(BANNERS))
        mains = {name: MainCategory.objects.create(maincategoryname=name, icon="static/" + img)
                 for name, img in MAIN_CATEGORIES.items()}
        subs = {(m, s): SubCategory.objects.create(maincategoryid=mains[m], subcategoryname=s, icon="static/" + img)
                for m, s, img in SUBCATEGORIES}
        brands = {name: Brand.objects.create(brandname=name, icon="static/" + img) for name, img in BRANDS.items()}

        for main, sub, brand, name, desc, cover, variants in PRODUCTS:
            product = Product.objects.create(maincategoryid=mains[main], subcategoryid=subs[(main, sub)],
                                             brandid=brands[brand], productname=name,
                                             productdescription=desc, icon="static/" + cover)
            for subname, sdesc, qty, price, offer, color, size, offertype, icons in variants:
                ProductDetail.objects.create(maincategoryid=mains[main], subcategoryid=subs[(main, sub)],
                                             brandid=brands[brand], productid=product, productsubname=subname,
                                             productsubdescription=sdesc, qty=qty, price=price, offerprice=offer,
                                             color=color, size=size, offertype=offertype, icon=icons)

        if not AdminLogin.objects.exists():
            AdminLogin.objects.create(emailid="admin@sevenshades.com", mobileno="9999999999",
                                      adminname="Admin", password="admin123", picture="profile.webp")
        AdminLogin.objects.filter(picture="").update(picture="profile.webp")
        Users.objects.get_or_create(mobileno="9876543210", defaults=dict(
            emailid="demo@sevenshades.com", firstname="Demo", lastname="User", password="demo123", dob="2000-January-1"))

        self.stdout.write(self.style.SUCCESS(
            f"Loaded {len(mains)} categories, {len(subs)} subcategories, {len(brands)} brands, "
            f"{Product.objects.count()} products, {ProductDetail.objects.count()} variants."))
