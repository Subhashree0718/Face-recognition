import requests
from dateandwhatsapp import sendmessage
from getlocationinfo2 import getlocation

mylocation = getlocation()

def add_in_base(a):
    idx = 0
    actual_name = ""
    adhaar = ""

    # Split name and adhaar
    for i in range(len(a)-1, -1, -1):
        if a[i] == '_':
            idx = i
            break
    
    actual_name = a[:idx]
    adhaar = a[idx+1:]

    dataval = {
        "name": actual_name,
        "adhaar": adhaar,
        "locationval": mylocation
    }

    # Send location to API
    r = requests.post(url="http://localhost:5000/api/foundlocation/addlocation", json=dataval)
    print(r.text)

    # This was outside the function - FIXED
    newr = requests.get(url=f"http://localhost:5000/api/missingpeople/getallpersons/{adhaar}")
    newrdata = newr.json()

    if newrdata:
        print(newrdata[0]['phonenumber'])
        sendmessage(newrdata[0]['phonenumber'], actual_name, adhaar, mylocation)
    else:
        print("No data found for this adhaar:", adhaar)
