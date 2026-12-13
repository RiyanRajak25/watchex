Output "assets/readme/build-demo.gif"
Set Shell "powershell"
Set FontSize 16
Set Width 1200
Set Height 640
Set Padding 22
Set TypingSpeed 28ms
Set Theme "TokyoNight"

Hide
Type "function global:prompt { 'watchex> ' }; clear"
Enter
Sleep 400ms
Show

Type "npx next build"
Enter
Wait+Screen@90s /First Load JS shared/
Sleep 2600ms
