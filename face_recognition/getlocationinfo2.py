# import requests


# # code to get geographical data using geo API to detect location the person currently is

# def getlocation():
#     r=requests.get("https://get.geojs.io/")

#     ip_request=requests.get("https://get.geojs.io/v1/ip/geo/10.10.25.148.json")
#     ipAdd=ip_request.json()["ip"]

#     # print(ipAdd)
#     url="https://get.geojs.io/v1/ip/geo/"+ipAdd+".json"

#     geo_request=requests.get(url)
#     geo_data=geo_request.json()
   
#     return geo_data
   
import requests

def getlocation():
    # Step 1: Get the public IP dynamically
    ip_request = requests.get("https://get.geojs.io/v1/ip.json")
    ip_data = ip_request.json()
    ip_address = ip_data["ip"]

    # Step 2: Pass the IP to the Geo API to get location details
    url = f"https://get.geojs.io/v1/ip/geo/{ip_address}.json"
    geo_request = requests.get(url)
    geo_data = geo_request.json()

    return geo_data

# Example usage
location = getlocation()
print(location)
