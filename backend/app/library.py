# Library file upload/list logic (local storage, in-memory index for demo)
import os
from fastapi import UploadFile
from typing import List

LIBRARY_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../library_files'))
if not os.path.exists(LIBRARY_DIR):
    os.makedirs(LIBRARY_DIR)

# In-memory index for demo
library_index = []

def save_file(file: UploadFile):
    file_id = len(library_index) + 1
    path = os.path.join(LIBRARY_DIR, f"{file_id}_{file.filename}")
    with open(path, 'wb') as f:
        f.write(file.file.read())
    entry = {"id": file_id, "title": file.filename, "type": file.content_type, "path": path}
    library_index.append(entry)
    return entry

def list_files():
    return library_index

def get_file_path(file_id: int):
    for entry in library_index:
        if entry["id"] == file_id:
            return entry["path"]
    raise FileNotFoundError()
