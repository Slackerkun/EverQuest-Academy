$ErrorActionPreference="Stop"
Set-Location $PSScriptRoot
& "$env:windir\Microsoft.NET\Framework64\v4.0.30319\csc.exe" /nologo /target:winexe /out:EverQuestAcademy.exe /win32icon:crest.ico /resource:index.html,index.html /resource:crest.ico,crest.ico /resource:village.png,village.png /resource:gold.png,gold.png /resource:mint.png,mint.png /resource:spark.png,spark.png /resource:unicorn.png,unicorn.png /resource:academy.css,academy.css /resource:academy.js,academy.js /resource:catalog.js,catalog.js /resource:learn.js,learn.js /resource:kanji.js,kanji.js /resource:english.js,english.js /resource:reader.js,reader.js /resource:courses.js,courses.js /resource:lessons.js,lessons.js Launcher.cs
if ($LASTEXITCODE) {throw "Build failed"}

