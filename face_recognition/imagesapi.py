from PIL import Image
from io import BytesIO
import numpy as np
import requests
from images_update import makenew

def getimages():
    url = "http://localhost:5000/api/missingpeople/getallpersons"
    mydata = requests.get(url)
    finaldata = mydata.json()

    # Clear old images folder
    makenew()

    for i in range(len(finaldata)):
        fdata = finaldata[i]['image']['data']['data']  # This is a list of int values (0-255)
        byte_array = bytes(fdata)  # Converts list to actual byte stream
        
        # Open image safely using context manager
        with Image.open(BytesIO(byte_array)) as img:
            newname = finaldata[i]['name'] + '_' + finaldata[i]['adhaar_number']
            img.save(f"./images/{newname}.png")
