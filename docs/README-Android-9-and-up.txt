PROJECT VISTADROID - GSI, version 1.0
For phones that came with Android 9 or newer
Based on LineageOS 20 (Android 13), AndyYan's arm64_bvS-vndklite build


READ THIS FIRST
  This GSI has never run on a phone. The files in it were checked, but nobody
  has started it yet, so you would be the first. Back up everything you want
  to keep, and only use a phone you know how to bring back to its original
  firmware.


WILL IT WORK ON MY PHONE?
  It holds the parts for drivers from Android 9, 10, 11, 12 and 13.

    came with 9 to 13, and runs 13 or older now   worth a try
    came with 9 to 13, but was updated to 14+     may not start
    came with 14 or newer                         don't expect it to start

  What counts is the version it had when it was new, not only the one it has
  now. Look your phone up on gsmarena.com if you aren't sure.
  Don't put older firmware on your phone just to try this. Some phones refuse
  to start for good after that.

  You also need:
  - An unlocked bootloader. Unlocking erases the phone, and some phones and
    carriers don't allow it at all.
  - The app "Treble Info" has to say arm64 and A/B.
  - About 2.3 GB of room for the system.


WHAT YOU NEED
  - VistaDroid-1.0-GSI-arm64-ab.img.gz
  - A PC with Google's "SDK Platform-Tools" (this is where fastboot is)
  - 7-Zip
  - The original firmware of your phone, for the way back
  - vbmeta.img, taken from that same firmware


WAY 1: TRY IT WITHOUT REPLACING YOUR ANDROID
Only phones that came with Android 10 or newer, and not all of them.
  1. Install "DSU Sideloader" (it is on GitHub, by VegaBobo).
  2. Choose the .img.gz as it is and give it 16 GB or more for user data.
  3. Restart into it from the notification. Restarting once more brings your
     own Android back.


WAY 2: INSTALL IT (ERASES THE PHONE)
If there is a guide for installing a GSI on your exact phone, follow that one
where it says something else.

  Before you start: remove your Google account and your PIN from the phone,
  and charge it to at least 50%.

  Unpack the .gz with 7-Zip. You get a file that ends in .img. Put it and
  vbmeta.img in the platform-tools folder and open a command prompt there.

  CAME WITH ANDROID 10 OR NEWER
    adb reboot bootloader
    fastboot --disable-verity --disable-verification flash vbmeta vbmeta.img
    fastboot reboot fastboot
    fastboot flash system VistaDroid-1.0-GSI-arm64-ab.img
    fastboot -w
    fastboot reboot

    "Not enough space to resize partition"?
    fastboot getvar current-slot              (says a or b, or nothing)
    fastboot delete-logical-partition product_a
    Use product_b if it said b, or only product if it said nothing. Then
    flash system again.

  CAME WITH ANDROID 9
    Most of these have no "fastboot reboot fastboot", so everything happens
    in the bootloader:
    adb reboot bootloader
    fastboot --disable-verity --disable-verification flash vbmeta vbmeta.img
    fastboot flash system VistaDroid-1.0-GSI-arm64-ab.img
    fastboot -w
    fastboot reboot
    If it says that there is no vbmeta partition, leave that line out.
    If the image is too big for the system partition, it won't fit on this
    phone.

  SAMSUNG
    Samsung phones have no fastboot. You need TWRP for your exact model:
    Install > Install Image > the .img > System Image, then
    Wipe > Format Data > type yes. Unlocking the bootloader breaks Knox for
    good, so Samsung Pay and Secure Folder won't come back.


THE FIRST START
  Takes up to 10 minutes. Then Windows sets itself up. If the green bar is
  still running after 20 minutes, it isn't going to work on this phone.


BACK TO YOUR OWN ANDROID
  Install the original firmware with the tool of your phone's maker, and erase
  the phone once more. Don't lock the bootloader before the original Android
  has started again, or the phone may not start at all.


SOMETHING IS WRONG?
  The phone writes down its first eight starts. About three minutes after it
  has started you find the log here:
      VistaDroid\startup-log.txt      on the phone's storage
  When Android never gets that far, connect it to a PC and try:
      adb root
      adb pull /data/local/vistadroid
  Send the log together with the name of the phone and the Android version it
  came with. It holds the names of installed programs and what they reported,
  so look through it before you post it in public. Nothing is ever sent by
  itself.


GOOD TO KNOW
  - There is no Play Store and there are no Google programs in it.
  - USB debugging is on from the start and doesn't ask before it trusts a PC.
    That is how the log can be read when the phone gets stuck. Don't connect
    the phone to a PC you don't trust, and don't make it your main phone.
  - Banking programs will most likely refuse to run.
  - Back, Home and Recent programs are buttons along the bottom, with Vista's
    look. Recent programs opens Flip 3D. Your phone's own swiping is off.
  - It has its own root helper and needs no Magisk. Other programs that want
    root ask the superuser that is built into the GSI.
  - Fingerprint, camera, calls and VoLTE depend on your phone's drivers. Any
    of them can be missing.


VistaDroid is a fan project. It isn't made, sold or supported by Microsoft.
Windows Vista, its pictures, sounds and names are the property of Microsoft
Corporation. All credit for them goes to Microsoft.
LineageOS, AndyYan, phhusson and everyone behind Treble: thank you.
