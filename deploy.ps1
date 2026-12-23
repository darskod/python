# Saytni yangilaş: özgarişlarni GitHub'ga yuboradi, GitHub Pages avtomatik qayta joylaydi.
param([string]$Xabar = "Sayt yangilandi")

Set-Location $PSScriptRoot

# Brauzer eski fayllarni keşdan olmasligi uçun versiya belgisini yangilaymiz
$v = Get-Date -Format "yyyyMMddHHmm"
$html = Get-Content index.html -Raw -Encoding UTF8
$html = [regex]::Replace($html, '\?v=[0-9A-Za-z]+', "?v=$v")
[IO.File]::WriteAllText("$PSScriptRoot\index.html", $html, (New-Object Text.UTF8Encoding $false))

# js/data dagi hamma bob bitta js/darslar.js fayliga yiğiladi (sahifa tezroq oçiladi). Tahrirni js/data da qiling
$boblar = Get-ChildItem "$PSScriptRoot\js\data\*.js" | Sort-Object Name | ForEach-Object { Get-Content $_.FullName -Raw -Encoding UTF8 }
[IO.File]::WriteAllText("$PSScriptRoot\js\darslar.js", ($boblar -join "`n;`n"), (New-Object Text.UTF8Encoding $false))

git add -A
git commit -m $Xabar
if ($?) { git push } else { Write-Host "Özgariş yöq — yuboriladigan narsa topilmadi." }
