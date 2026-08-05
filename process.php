<?php

include "config.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $fullname = mysqli_real_escape_string($conn, trim($_POST['fullname']));
    $email = mysqli_real_escape_string($conn, trim($_POST['email']));
    $studentid = mysqli_real_escape_string($conn, trim($_POST['studentid']));
    $event = mysqli_real_escape_string($conn, trim($_POST['event']));
    $phone = mysqli_real_escape_string($conn, trim($_POST['phone']));
    $event_date = mysqli_real_escape_string($conn, trim($_POST['event-date']));
    $gender = isset($_POST['gender']) ? $_POST['gender'] : "";
    $comments = mysqli_real_escape_string($conn, trim($_POST['comments']));

    $sql = "INSERT INTO registrations
    (fullname,email,studentid,event,phone,event_date,gender,comments)

    VALUES

    ('$fullname','$email','$studentid','$event','$phone','$event_date','$gender','$comments')";

    if(mysqli_query($conn,$sql))
    {
        echo "<h2>Registration Successful!</h2>";
        echo "<p>Your registration has been submitted successfully.</p>";
        echo "<a href='register.html'>Register Another Student</a>";
    }
    else
    {
        echo "Error: ".mysqli_error($conn);
    }

    mysqli_close($conn);

}

?>
