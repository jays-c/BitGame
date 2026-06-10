<?php
$conn = new mysqli("localhost", "root", "", "binarygame");

$result = $conn->query(
    "SELECT player_name, score
     FROM scores
     ORDER BY score DESC
     LIMIT 10"
);

while($row = $result->fetch_assoc()) {
    echo $row['player_name'] . " - " . $row['score'] . "<br>";
}
?>