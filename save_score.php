<?php
$conn = new mysqli("localhost", "root", "", "binarygame");

if ($conn->connect_error) {
    die("Connection failed");
}

$data = json_decode(file_get_contents("php://input"), true);

$name = $data["name"];
$score = $data["score"];
$round = $data["round"];

$sql = "INSERT INTO scores (player_name, score, round_number)
        VALUES (?, ?, ?)";

$stmt = $conn->prepare($sql);
$stmt->bind_param("sii", $name, $score, $round);
$stmt->execute();

echo json_encode(["success" => true]);

$stmt->close();
$conn->close();
?>