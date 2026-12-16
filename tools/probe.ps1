$c = [System.IO.File]::ReadAllText('C:\Users\Akash\messenger-clone\src-ref\App3D.js')
Write-Host '=== THREE REVISION ==='
[regex]::Matches($c, 'REVISION\s*=\s*"([^"]+)"') | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique
[regex]::Matches($c, 'REVISION\s*=\s*''([^'']+)''') | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique
Write-Host '=== window.__THREE__ ==='
[regex]::Matches($c, '.{80}__THREE__.{80}') | Select-Object -First 2 | ForEach-Object { $_.Value }
Write-Host '=== semver-like strings ==='
[regex]::Matches($c, '"(\d+\.\d+\.\d+)"') | ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique | Select-Object -First 30
Write-Host '=== svelte version hints ==='
[regex]::Matches($c, '.{50}(VERSION|version)=.{50}') | Select-Object -First 6 | ForEach-Object { $_.Value }
Write-Host '=== tween lib ==='
[regex]::Matches($c, '.{60}(Group|Tween).{0,20}update.{40}') | Select-Object -First 3 | ForEach-Object { $_.Value }
Write-Host '=== colyseus / multiplayer ==='
[regex]::Matches($c, '.{60}(Colyseus|colyseus|joinOrCreate|roomPrefix).{60}') | Select-Object -First 6 | ForEach-Object { $_.Value }