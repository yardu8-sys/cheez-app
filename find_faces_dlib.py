import cv2
import sys

def main():
    img = cv2.imread('assets/pic-finale.jpg')
    if img is None:
        print("Image not found")
        sys.exit(1)
        
    h, w = img.shape[:2]
    
    # We will use face_recognition library if possible
    try:
        import face_recognition
        rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
        boxes = face_recognition.face_locations(rgb)
        for (top, right, bottom, left) in boxes:
            print(f"Face found at: x={left/w*100:.1f}%, y={top/h*100:.1f}%, w={(right-left)/w*100:.1f}%, h={(bottom-top)/h*100:.1f}%")
    except ImportError:
        print("face_recognition not installed")
if __name__ == '__main__':
    main()
