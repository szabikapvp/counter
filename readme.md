# Verziókezelés - git
## Helyi repo létrehozása

- inicializálás, megszületik a helyi repo:
    > git init
- ellenőrzés, mi módosult?
    > git status
- minden fájlt amiben történt módosulás szeretnék az új verzióba elmenteni:
    > git add .
- felhasználónév és email beállítása
    > git config user.name ...
    > got config user.email ...
- új verzió megszületése (commit)
    > git commit -m "init"

## Távoli repo létrehozása, összekapcsolás 

- GitHub új repo létrehozás
- összekapcsolás:
    > git remote add origin https://token@github.com/szabikapvp/counter.git
- első push:
    > git push -u origin master
- további push-oknál:
    > git push