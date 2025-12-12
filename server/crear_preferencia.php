<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");

// Leer el JSON recibido
$data = json_decode(file_get_contents("php://input"), true);

if(!isset($data["cart"]) || empty($data["cart"])) {
    echo json_encode(["error" => "Carrito vacío"]);
    exit;
}

$cart = $data["cart"];

// Coloca tu Access Token válido
$ACCESS_TOKEN = "APP_USR-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX";

// Crear items para Mercado Pago
$items = [];

foreach($cart as $p){
    $items[] = [
        "title" => $p["nombre"],
        "unit_price" => floatval($p["precio"]),
        "quantity" => intval($p["cantidad"]),
        "currency_id" => "CLP"
    ];
}

// Preparar preferencia
$preference = [
    "items" => $items,
    "back_urls" => [
        "success" => "https://TUWEB.cl/exito.html",
        "failure" => "https://TUWEB.cl/fallo.html",
        "pending" => "https://TUWEB.cl/pendiente.html"
    ],
    "auto_return" => "approved"
];

// Enviar preferencia
$ch = curl_init("https://api.mercadopago.com/checkout/preferences");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Authorization: Bearer $ACCESS_TOKEN",
    "Content-Type: application/json"
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($preference));

$res = curl_exec($ch);
$code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if($code == 201 || $code == 200){
    $json = json_decode($res, true);
    echo json_encode(["init_point" => $json["init_point"]]);
} else {
    echo json_encode([
        "error" => "Mercado Pago rechazó la petición",
        "detalle" => $res
    ]);
}
