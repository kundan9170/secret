MUSIC
-----
The site already has an original score (written in code, in js) that changes with every chapter. It always plays.

You can ALSO give any chapter a real song:

  1. Put the mp3 in this folder, e.g.  teenage-dream.mp3
  2. In index.html, find  CONFIG.tracks  at the top of the script.
     all:     the song that plays under every chapter, from the first tap          (teenage-dream.mp3)
     letter:  the song that takes over when the letter begins                      (those-eyes.mp3)
     ps:      same file as the letter, so it carries on
     If those-eyes.mp3 is not in this folder, teenage dream simply keeps playing through the letter.
     Add more lines to give other chapters their own song (the keys are: gift, rose, cake, sky, stars, tree, letter, ps).
     Optional extras:  start: 42   (begin 42 seconds in)     volume: 0.6   (0 to 1, normal is 0.85)
     Give two chapters in a row the same src and the song carries on without restarting.
  3. If a file is missing, that chapter simply keeps the original score. Nothing breaks.

I did not include any copyrighted songs. You supply the mp3.
This repository and its website are public, so any file placed here can be downloaded by anyone.

VOICE NOTE (optional, and the most personal thing you can add)
-------------------------------------------------------------
Record 20-30 seconds of yourself (a happy birthday, or humming) and save it as  voice.mp3  in this folder.
At the end of the letter, a button  [ > play it ]  appears. The music ducks while it plays, then the question comes.
If voice.mp3 is not here, that step is skipped.
