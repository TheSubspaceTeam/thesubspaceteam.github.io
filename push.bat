@echo off
cd /d "D:\sites\thesubspaceteam.github.io"
git add .
git commit -m "Update site %date% %time%"
git push origin main
pause