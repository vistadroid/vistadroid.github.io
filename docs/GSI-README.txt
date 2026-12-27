PROJECT VISTADROID - GSI, version 1.0
Based on LineageOS 20 (Android 13), AndyYan's arm64_bvS-vndklite build


THIS HAS NEVER RUN ON A PHONE. The files in it were checked, but nobody has
started it yet. You are the first. Make a backup of everything you want to
keep, and only use a phone you can bring back to its original firmware.


WHAT KIND OF PHONE
  - Project Treble, 64 bit (arm64), system-as-root ("A/B" in Treble Info).
    The app "Treble Info" tells you. It has to say arm64 and A/B.
  - It came with Android 9 or newer.
  - The bootloader is unlocked.
  - The Galaxy S7 and S7 edge (Exynos) have none of this by themselves. They
    have the ROM from this project. To test the GSI on one, see the end.


THE SAFE WAY: TRY IT WITHOUT REPLACING ANYTHING (DSU)
  1. Install "DSU Sideloader" (it is on GitHub, by VegaBobo).
  2. Choose VistaDroid-1.0-GSI-arm64-ab.img.gz and give it 16 GB or
     more for user data.
  3. Restart into it from the notification. Restarting once more brings your
     own Android back.
  Not every phone can do this.


THE REAL WAY: FASTBOOT (ERASES THE PHONE)
  1. Unpack the .gz with 7-Zip. You get a file that ends in .img.
  2. Restart the phone into fastbootd:   fastboot reboot fastboot
  3. fastboot flash system VistaDroid-1.0-GSI-arm64-ab.img
     "Not enough space"?  fastboot delete-logical-partition product_a
     (or product_b, whichever is active) and try again.
  4. Many phones also need this, with the vbmeta.img of their own firmware:
     fastboot --disable-verity --disable-verification flash vbmeta vbmeta.img
  5. fastboot -w        (this erases everything on the phone)
  6. fastboot reboot
  Your phone's own guide for installing a GSI comes first where it says
  something else. Samsung phones use Odin or TWRP instead of fastboot.


THE FIRST START
  Takes up to 10 minutes. Then Windows sets itself up. If the green bar is
  still running after 20 minutes, it isn't going to work on this phone.


SOMETHING IS WRONG?
  The phone writes down its first eight starts. About three minutes after it
  has started you find the log here:
      VistaDroid\startup-log.txt      on the phone's storage
  When Android never gets that far, connect it to a PC and use:
      adb root
      adb pull /data/local/vistadroid
  Send the log together with the name of the phone. It holds the names of
  installed programs and what they reported, so look through it before you
  post it in public. Nothing is ever sent by itself.


GOOD TO KNOW
  - Back, Home and Recent programs are buttons along the bottom, with Vista's
    look. Recent programs opens Flip 3D. Your phone's own swiping is off.
  - Because those buttons are there, Vista's taskbar stays on the desktop and
    in VistaDroid's own programs.
  - VistaDroid has its own root helper and needs no Magisk. Other programs
    that want root ask the superuser that is built into the GSI.
  - The LED light, the clock on the curved edge and the Vista charging screen
    belong to the S7 edge and are not in here or do nothing.


GALAXY S7 EDGE (EXYNOS), ONLY FOR TESTING
  Kethen's project gives these phones the missing driver partition:
      https://github.com/Kethen/herolte_treble
  Its page comes first where it says something else. S7: herolte files,
  S7 edge: hero2lte files.
  1. Back up everything in TWRP to an SD card, and copy your photos and files
     to a PC. TWRP's backup leaves those out, and step 4 erases them.
  2. Flash TWRP 3.6.2_9-0. The newest one is too big.
  3. Flash twrp_patcher.zip. The phone restarts into TWRP by itself.
  4. Wipe > Format Data > type yes. Restart into TWRP again.
  5. Flash the vndk32 vendor for hero2lte.
     From here on don't wipe Cache: the drivers live there now.
  6. Install > Install Image > the .img (unpacked) > System Image.
  7. Flash phh_aosp13_patcher.zip. Restart.
  Back to the normal ROM: flash the newest TWRP, change Cache's file system
  to ext4 (Wipe > Advanced Wipe > Cache > Repair or Change File System),
  Format Data, then flash the ROM or restore the backup.
  ADB over the USB cable doesn't work there, so use the log on the storage.


VistaDroid is a fan project. It isn't made, sold or supported by Microsoft.
Windows Vista, its pictures, sounds and names are the property of Microsoft
Corporation. All credit for them goes to Microsoft.
LineageOS, AndyYan, phhusson and everyone behind Treble: thank you.
