import cv2
import sys

def main():
    img = cv2.imread('assets/pic-finale.jpg')
    if img is None:
        print("Image not found")
        sys.exit(1)
        
    h, w = img.shape[:2]
    print(f"Image size: {w}x{h}")
    
    # Load the pre-trained Haar Cascade classifier for face detection
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    
    # Convert image to grayscale
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    
    # Detect faces
    faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(30, 30))
    
    for (x, y, fw, fh) in faces:
        print(f"Face found at: x={x/w*100:.1f}%, y={y/h*100:.1f}%, w={fw/w*100:.1f}%, h={fh/h*100:.1f}%")

if __name__ == '__main__':
    main()
