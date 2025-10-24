<?php
header("Content-Type: application/json; charset=UTF-8");
$servername = "localhost";
$username = "";
$password = "";
$dbname = "";
$tableName = "document_study";

try {
    if (!isset($_REQUEST['subject'])) {
        throw new Exception("缺少必要的参数: subject");
    }
    
    $searchSubject = $_REQUEST['subject'];
    
    $conn = new PDO("mysql:host=$servername;dbname=$dbname;charset=utf8", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    $sql = "SELECT * FROM $tableName WHERE subject = :subject";
    $stmt = $conn->prepare($sql);
    $stmt->bindParam(':subject', $searchSubject, PDO::PARAM_STR);
    $stmt->execute();
    
    $data = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (count($data) > 0) {
        echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    } else {
        echo json_encode(['error' => "未找到subject为 '$searchSubject' 的数据"], JSON_UNESCAPED_UNICODE);
    }
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => '数据库错误: ' . $e->getMessage()], JSON_UNESCAPED_UNICODE);
} catch(Exception $e) {
    http_response_code(400);
    echo json_encode(['error' => $e->getMessage()], JSON_UNESCAPED_UNICODE);
}

$conn = null;
?>    