<?php
// 设置内容类型和字符集
header("Content-Type: application/json;charset=utf-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

// 设置内部字符编码为UTF-8
mb_internal_encoding("UTF-8");
// 设置HTTP输出编码
mb_http_output("UTF-8");
// 设置默认字符集
ini_set('default_charset', 'utf-8');

// 数据库连接配置
$servername = "localhost";
$username = "";  // 替换为你的数据库用户名
$password = "";      // 替换为你的数据库密码
$dbname = ""; // 替换为你的数据库名

// 创建连接
$conn = new mysqli($servername, $username, $password, $dbname);

// 检查连接
if ($conn->connect_error) {
    die(json_encode(["success" => false, "message" => "数据库连接失败: " . $conn->connect_error]));
}
$conn->set_charset("utf8");

// 检查是否是POST请求
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(["success" => false, "message" => "只允许POST请求"]);
    exit();
}

try {
    // 获取POST数据
    $type = $_POST['type'] ?? '';
    $name = $_POST['name'] ?? ''; // 这是用户输入的文件名
    $term = $_POST['term'] ?? '';
    $subject = $_POST['subject'] ?? '';
    $major = $_POST['major'] ?? '';

    // 确保所有字符串都是UTF-8编码
    $type = mb_convert_encoding($type, 'UTF-8', 'auto');
    $name = mb_convert_encoding($name, 'UTF-8', 'auto');
    $term = mb_convert_encoding($term, 'UTF-8', 'auto');
    $subject = mb_convert_encoding($subject, 'UTF-8', 'auto');
    $major = mb_convert_encoding($major, 'UTF-8', 'auto');
    
    // 记录接收到的数据用于调试
    error_log("Received data - Type: $type, Name: $name, Term: $term, Subject: $subject, Major: $major");

    // 根据不同类型检查必要字段
    if (empty($type) || empty($name) || empty($term)) {
        echo json_encode(["success" => false, "message" => "缺少必要参数"]);
        exit();
    }

    if ($type === 'study' && (empty($subject) || empty($major))) {
        echo json_encode(["success" => false, "message" => "复习资料必须提供科目和专业信息"]);
        exit();
    }
    
    if (($type === 'form' || $type === 'notice') && empty($major)) {
        echo json_encode(["success" => false, "message" => "表格和通知文件必须提供来源信息"]);
        exit();
    }

    // 处理文件上传
    if (!isset($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
        echo json_encode(["success" => false, "message" => "文件上传失败"]);
        exit();
    }

    $file = $_FILES['file'];
    $fileName = $file['name'];
    $fileTmpPath = $file['tmp_name'];
    $fileSize = $file['size'];
    $fileType = $file['type'];

    // 确保文件名是UTF-8编码
    $fileName = mb_convert_encoding($fileName, 'UTF-8', 'auto');
    
    // 验证文件类型
    $allowedTypes = [
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-powerpoint',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/zip',
        'application/x-zip-compressed',
        'application/pdf'
    ];

    $allowedExtensions = ['xls', 'xlsx', 'ppt', 'pptx', 'doc', 'docx', 'zip', 'pdf'];
    $fileExtension = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));

    if (!in_array($fileType, $allowedTypes) && !in_array($fileExtension, $allowedExtensions)) {
        echo json_encode(["success" => false, "message" => "不支持的文件类型"]);
        exit();
    }

    // 根据文件类型确定存储路径
    $uploadDir = '';
    $dbPathPrefix = ''; // 数据库中存储的路径前缀
    switch ($type) {
        case 'study':
            $uploadDir = 'document/study/';
            $dbPathPrefix = 'study/';
            break;
        case 'form':
            $uploadDir = 'document/form/';
            $dbPathPrefix = 'form/';
            break;
        case 'notice':
            $uploadDir = 'document/notice/';
            $dbPathPrefix = 'notice/';
            break;
        default:
            echo json_encode(["success" => false, "message" => "无效的文件类型"]);
            exit();
    }

    // 确保目录存在
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0755, true);
    }

    // 使用用户输入的文件名而不是原始文件名
    $fileNameWithoutExtension = mb_substr($name, 0, 100); // 使用$name而不是原始文件名
    
    // 对文件名进行安全处理，只移除系统禁止的字符
    $fileNameWithoutExtension = str_replace(array('/', '\\', ':', '*', '?', '"', '<', '>', '|'), '_', $fileNameWithoutExtension);
    
    $finalFileName = $fileNameWithoutExtension . '.' . $fileExtension;
    
    // 检查文件是否已存在，如果存在则添加数字后缀
    $counter = 1;
    while (file_exists($uploadDir . $finalFileName)) {
        $finalFileName = $fileNameWithoutExtension . '_' . $counter . '.' . $fileExtension;
        $counter++;
        
        // 防止文件名过长
        if (strlen($finalFileName) > 150) {
            $fileNameWithoutExtension = mb_substr($fileNameWithoutExtension, 0, 90);
            $finalFileName = $fileNameWithoutExtension . '_' . $counter . '.' . $fileExtension;
        }
    }
    
    // 确保文件名使用UTF-8编码
    $finalFileName = mb_convert_encoding($finalFileName, 'UTF-8', 'auto');
    
    $destPath = $uploadDir . $finalFileName;
    // 数据库中只存储相对路径，不包含document前缀
    $dbDestPath = $dbPathPrefix . $finalFileName;

    // 移动文件到目标位置
    if (!move_uploaded_file($fileTmpPath, $destPath)) {
        echo json_encode(["success" => false, "message" => "文件保存失败"]);
        exit();
    }

    // 插入数据库记录
    $tableName = '';
    switch ($type) {
        case 'study':
            $tableName = 'document_study';
            $sql = "INSERT INTO `$tableName` (`name`, `subject`, `term`, `major`, `download`, `type`) VALUES (?, ?, ?, ?, ?, ?)";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("ssssss", $name, $subject, $term, $major, $dbDestPath, $fileExtension);
            break;
        case 'form':
            $tableName = 'document_form';
            $sql = "INSERT INTO `$tableName` (`name`, `term`, `major`, `download`, `type`) VALUES (?, ?, ?, ?, ?)";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("sssss", $name, $term, $major, $dbDestPath, $fileExtension);
            break;
        case 'notice':
            $tableName = 'document_notice';
            $sql = "INSERT INTO `$tableName` (`name`, `term`, `major`, `download`, `type`) VALUES (?, ?, ?, ?, ?)";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param("sssss", $name, $term, $major, $dbDestPath, $fileExtension);
            break;
        default:
            echo json_encode(["success" => false, "message" => "无效的文件类型"]);
            exit();
    }

    if ($stmt->execute()) {
        echo json_encode(["success" => true, "message" => "文件上传成功"]);
    } else {
        // 删除已上传的文件
        unlink($destPath);
        echo json_encode(["success" => false, "message" => "数据库记录插入失败: " . $conn->error]);
    }

    $stmt->close();
} catch (Exception $e) {
    echo json_encode(["success" => false, "message" => "发生错误: " . $e->getMessage()]);
}

$conn->close();
?>