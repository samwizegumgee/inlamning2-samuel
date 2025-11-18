<?php
date_default_timezone_set('Europe/Stockholm');
$time = date('Y-m-d H:i:s');

// Försök först använda SERVER_ADDR om det finns
$ip = $_SERVER['SERVER_ADDR'] ?? null;

// Om det saknas (t.ex. i php -S), försök istället ta hostname → IP
if ($ip === null) {
    $hostname = gethostname();
    if ($hostname !== false) {
        $ip = gethostbyname($hostname);
    }
}

// Om allt misslyckas, fallback lösning
if (!$ip) {
    $ip = 'Okänt (lokal utveckling)';
}
?>


<!DOCTYPE html>
<html lang="sv">
<head>
    <meta charset="UTF-8">
    <title>Testapp– Samuel Bengtsson</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: #eef2ff;
            padding: 40px;
            text-align: center;
        }
        .box {
            padding: 30px;
            background: white;
            border-radius: 12px;
            border: 1px solid #ccc;
            display: inline-block;
        }
    </style>
</head>
<body>

<div class="box">
    <h1>ECS Testapp</h1>
    <p>Om du ser den här sidan körs containern i <b>AWS ECS Fargate</b>.</p>

    <p><b>Serverns tid:</b> <?php echo $time; ?></p>
    <p><b>Container IP:</b> <?php echo $ip; ?></p>

    <p>Allt fungerar – Docker → ECS → Fargate → Internet!</p>
</div>

</body>
</html>
