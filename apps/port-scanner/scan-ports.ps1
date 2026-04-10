$ErrorActionPreference = 'SilentlyContinue'
$result = [System.Collections.Generic.List[object]]::new()

$netstatOutput = & netstat -ano 2>&1

foreach ($line in $netstatOutput) {
    $line = $line.ToString().Trim()

    # TCP: TCP   0.0.0.0:80   0.0.0.0:0   LISTENING   1234
    if ($line -match '^TCP\s+(\S+)\s+\S+\s+(\S+)\s+(\d+)$') {
        $localAddr = $Matches[1]
        $state     = $Matches[2]
        $pid       = [int]$Matches[3]
        $port      = ($localAddr -split ':')[-1]
        $proc      = Get-Process -Id $pid -ErrorAction SilentlyContinue
        $result.Add([PSCustomObject]@{
            port     = $port
            protocol = 'TCP'
            state    = $state
            pid      = $pid
            name     = if ($proc) { $proc.Name } else { 'Unknown' }
            cpu      = if ($proc) { [math]::Round([double]$proc.CPU, 2) } else { 0 }
            memory   = if ($proc) { [math]::Round($proc.WorkingSet64 / 1MB, 1) } else { 0 }
        })
    }
    # UDP: UDP   0.0.0.0:53   *:*   1234
    elseif ($line -match '^UDP\s+(\S+)\s+\S+\s+(\d+)$') {
        $localAddr = $Matches[1]
        $pid       = [int]$Matches[2]
        $port      = ($localAddr -split ':')[-1]
        $proc      = Get-Process -Id $pid -ErrorAction SilentlyContinue
        $result.Add([PSCustomObject]@{
            port     = $port
            protocol = 'UDP'
            state    = 'N/A'
            pid      = $pid
            name     = if ($proc) { $proc.Name } else { 'Unknown' }
            cpu      = if ($proc) { [math]::Round([double]$proc.CPU, 2) } else { 0 }
            memory   = if ($proc) { [math]::Round($proc.WorkingSet64 / 1MB, 1) } else { 0 }
        })
    }
}

if ($result.Count -gt 0) {
    ConvertTo-Json -InputObject @($result) -Compress
} else {
    Write-Output '[]'
}
