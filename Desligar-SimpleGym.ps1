param([string]$Runtime = '')

$ErrorActionPreference = 'Stop'
if (!$Runtime) { $Runtime = Join-Path $PSScriptRoot '.simplegym-runtime' }
$Runtime = [IO.Path]::GetFullPath($Runtime)

# Somente processos registrados pelo inicializador e pertencentes a este projeto.
$phpPidFile = Join-Path $Runtime 'simplegym-php.pid'
if (Test-Path -LiteralPath $phpPidFile) {
    $serverId = [int](Get-Content -LiteralPath $phpPidFile -Raw)
    $server = Get-CimInstance Win32_Process -Filter "ProcessId=$serverId"
    $phpExe = Join-Path $Runtime 'php\php.exe'
    $router = Join-Path $PSScriptRoot 'router.php'
    if ($server -and $server.ExecutablePath -eq $phpExe -and $server.CommandLine.Contains($router)) {
        Stop-Process -Id $serverId
        Write-Output 'Servidor PHP do SimpleGym encerrado.'
    }
    Remove-Item -LiteralPath $phpPidFile
}

$mysqlPidFile = Join-Path $Runtime 'simplegym-mysql.pid'
if (Test-Path -LiteralPath $mysqlPidFile) {
    $databaseId = [int](Get-Content -LiteralPath $mysqlPidFile -Raw)
    $database = Get-CimInstance Win32_Process -Filter "ProcessId=$databaseId"
    $mysqlBin = Join-Path $Runtime 'mysql\mysql-8.4.11-winx64\bin'
    $mysqlData = Join-Path $Runtime 'mysql-data'
    $adminConfig = Join-Path $Runtime 'admin.cnf'
    if ($database -and $database.ExecutablePath -eq (Join-Path $mysqlBin 'mysqld.exe') -and $database.CommandLine.Contains($mysqlData)) {
        if (!(Test-Path -LiteralPath $adminConfig)) {
            throw 'PHP encerrado. Para encerrar o MySQL, use seu gerenciador ou configure admin.cnf privado no Runtime.'
        }
        & (Join-Path $mysqlBin 'mysqladmin.exe') "--defaults-extra-file=$adminConfig" '--host=127.0.0.1' 'shutdown'
        if ($LASTEXITCODE -ne 0) { throw 'O MySQL recusou o desligamento. Confira a configuração administrativa local.' }
        Write-Output 'MySQL do ambiente SimpleGym encerrado normalmente.'
    }
    Remove-Item -LiteralPath $mysqlPidFile
}
Write-Output 'Verificação concluída. Serviços externos não são encerrados por este script.'
