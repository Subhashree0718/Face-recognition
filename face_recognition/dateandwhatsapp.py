
import requests
# code to send message to stakeholder in a particular format of whatsapp with time and location

def sendmessage(number,name,adhaar,location):
    city = location.get('city', 'Kanchipuram')
    Address = location.get('Address', 'Chennai Institute Of Technology, Sarathy Nagar, Kundrathur')
    region = location.get('region', 'South India')
    country = location.get('country', 'India')
    latitude = location.get('latitude', '21.9974')
    longitude = location.get('longitude', '79.0011')

    message=f"your Dear one with name {name} bearing adhaar number {adhaar} has been found at a location country:{country} region:{region} latitude:{latitude} longitude:{longitude} city:{city} Address: {Address} - regards Pharos"
    url = "https://api.ultramsg.com/instance140030/messages/chat"

    payload = f"token=f2a4yuu1s1vjr4b1&to=+91{number}&body="+message+"&priority=1&referenceId="
    headers = {'content-type': 'application/x-www-form-urlencoded'}

    response = requests.request("POST", url, data=payload, headers=headers)

    print(response.text)    

