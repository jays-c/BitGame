<?php
$conn = new mysqli("localhost", "root", "", "binarygame");

$sql = "SELECT player_name, score
        FROM scores
        ORDER BY score DESC
        LIMIT 10";

$result = $conn->query($sql);

$scores = [];

while($row = $result->fetch_assoc()) {
    $scores[] = $row;
}

echo json_encode($scores);

$conn->close();
?>