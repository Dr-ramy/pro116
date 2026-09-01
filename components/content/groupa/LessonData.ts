import type { ButtonItem } from "@/types/types"

// بيانات الدروس
export const lessons: {
  lesson_one: ButtonItem[]
  lesson_two: ButtonItem[]
} = {
  lesson_one: [
    { type: "button", id: "1vid1", text: "Weight", icon: "video" },
    { type: "button", id: "1vr1", text: "Lab", icon: "VR" },
    { type: "button", id: "1act1", text: "Activity", icon: "activity" },

    { type: "button", id: "1vid2", text: "Length and height ", icon: "video" },
    { type: "button", id: "1vr5", text: "Lab", icon: "VR" },
    { type: "button", id: "1act5", text: "Activity", icon: "activity" },

    { type: "button", id: "1vid3", text: "Head Circumference", icon: "video" },
    { type: "button", id: "1vr2", text: "Lab", icon: "VR" },
    { type: "button", id: "1act2", text: "Activity", icon: "activity" },

    { type: "button", id: "1vid4", text: "Chest Circumference", icon: "video" },
    { type: "button", id: "1vr3", text: "Lab", icon: "VR" },
    { type: "button", id: "1act3", text: "Activity", icon: "activity" },
    
    { type: "button", id: "1vid5", text: "Skinfold thickness ", icon: "video" },
    { type: "button", id: "1vr4", text: "Lab", icon: "VR" },
    { type: "button", id: "1act4", text: "Activity", icon: "activity" },
    ],
  lesson_two: [
    { type: "button", id: "2vid1", text: "Weight", icon: "video" },
    { type: "button", id: "2vr1", text: "Lab", icon: "VR" },
    { type: "button", id: "2act1", text: "Activity", icon: "activity" },
    { type: "button", id: "2vid2", text: "Hight", icon: "video" },
    { type: "button", id: "2vr2", text: "Lab", icon: "VR" },
    { type: "button", id: "2act2", text: "Activity", icon: "activity" },
    { type: "button", id: "2vid3", text: "Growth charts", icon: "video" },
    { type: "button", id: "2vid4", text: "Body Mass Index", icon: "video" },

  ],
}
// روابط الفيديوهات
export const videoMap: Record<string, string> = {
  "1vid0": "/videos/vid1/vid0.mp4",
  "1vid1": "/videos/vid1/vid1.mp4",
  "1vid2": "/videos/vid1/vid2.mp4",
  "1vid3": "/videos/vid1/vid3.mp4",
  "1vid4": "/videos/vid1/vid4.mp4",
  "1vid5": "/videos/vid1/vid5.mp4",
/*****************************************************************/
  "2vid0": "/videos/vid2/vid0.mp4",
  "2vid1": "/videos/vid2/vid1.mp4",
  "2vid2": "/videos/vid2/vid2.mp4",
  "2vid3": "/videos/vid2/vid3.mp4",
  "2vid4": "/videos/vid2/vid4.mp4",
/*****************************************************************/
}
// روابط النماذج
export const formLinks: Record<string, string> = {
  "1act1": " https://forms.gle/9tCSaZBUc99Ko53Z7",
  "1act2": "https://forms.gle/YW7jQCPPUumdmSta9 ",
  "1act3": "https://forms.gle/1PwsDT1NcChU7woA9 ",
  "1act4": "https://forms.gle/Hbjf5SMHohNht5bg9 ",
  "1act5": "https://forms.gle/1TD7ruPMpEvpCcBN7 ",
  "1vr1": "/3D/scenes/room1",
  "1vr2": "/3D/scenes/room2",
  "1vr3": "/3D/scenes/room3",
  "1vr4": "/3D/scenes/room4",
  "1vr5": "/3D/scenes/room5",
/*****************************************************************/
  "2act1": "https://forms.gle/Jw3hYK7YH5S3Nbqw7",
  "2act2": " https://forms.gle/aEPXAiBj6s1w1kq56",
  "2vr1": "/3D/scenes/room6",
  "2vr2": "/3D/scenes/room7",
}
