# Lovelle's Game Box

Offline games for Lovelle. Play at https://jovanlow96-cmd.github.io/Lovelle-game-box/

On iPad: open in Safari, Share, Add to Home Screen, then open it once while online.

## Credits

My Kitten uses the cat model from [ragdoll-pet](https://github.com/lin-pycom/ragdoll-pet) by lin-pycom (布偶猫模型：lin-pycom), licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Only the skeleton (where her joints are) is still taken from it, with shorter legs: her body, face and fur were sculpted again for this app. The posture code is ported from the same project (MIT License, Copyright lin-pycom). Meow sounds and animal clips are from [Mixkit](https://mixkit.co/).

The puppy, garden and food in 小狗数一数 (Count and feed) were made for this app. Its bark is from Mixkit.

The market stall, fruit and vegetables in 听一听 (Listen and find) were made for this app. The kitten in it is the one from My Kitten, credited above.

The tiger cub in Trace and go is made from the same [ragdoll-pet](https://github.com/lin-pycom/ragdoll-pet) cat model by lin-pycom ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). Only the skeleton is still taken from it, with shorter legs: the cub's body, face and striped coat were sculpted again for this app. The meadow was made for this app.

The animals, toys, numbers and garden in Link the Same were made for this app.

Princess Dress-Up: the princess's arms, legs and skeleton are from the [MakeHuman](https://github.com/makehumancommunity/makehuman) base mesh (CC0, public domain). Her head, face, gowns, hair, crowns, shoes, dance and the palace were made for this app. It is drawn with [three.js](https://threejs.org) (MIT License, Copyright three.js authors).

The recorded voice (the `voice` folder) was made with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) and [Kokoro-82M-v1.1-zh](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh) (Apache License 2.0). The tunes in the same folder were written for this app.

## Voice and music

Every sentence in the six main games is a recording in `voice/*.bin`; the list in `index.html` (`#voicelines`) says where each one is. A sentence that is not in the list is spoken by the device instead. The files are kept in the permanent cache, so a changed file needs a new name, in `index.html` and in `sw.js`.
