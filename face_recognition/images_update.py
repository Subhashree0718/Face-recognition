# import os

# # code to update image in image folder everytime code is ran
# target='./images/'

# def makenew():
#     for x in os.listdir(target):
#         if(x.endswith('.png')):
#             os.unlink(target+x)

import os
import time

target = './images/'

def makenew():
    for x in os.listdir(target):
        if x.endswith('.png'):
            file_path = os.path.join(target, x)
            try:
                os.unlink(file_path)
            except PermissionError:
                print(f"[WARNING] {file_path} is being used by another process. Retrying...")
                time.sleep(1)
                try:
                    os.unlink(file_path)
                except Exception as e:
                    print(f"[ERROR] Could not delete {file_path}: {e}")
