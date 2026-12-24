var day;
var hello;

switch (new Date().getDay()) {
  case 0:
    day = "الأحد";
    break;
  case 1:
    day = "الاثنين";
    break;
  case 2:
    day = "الثلاثاء";
    break;
  case 3:
    day = "الأربعاء";
    break;
  case 4:
    day = "الخميس";
    break;
  case 5:
    day = "الجمعة";
    break;
  case 6:
    day = "السبت";
    break;
}

if (new Date().getHours() < 12) {
  hello = "صباح الخير";
} else {
  hello = "مساء الخير";
}

document.getElementById("today").innerHTML = " - " + hello + "، النهارده " + day;

function validateNewsletter() {
  var x = document.forms["newsletterForm"]["email"].value;
  if (x == "") {
    alert("اكتبي البريد الإلكتروني");
    return false;
  }
  alert("شكرًا لاشتراكك");
  return false;
}

function validateLogin() {
  var x = document.forms["loginForm"]["email"].value;
  var y = document.forms["loginForm"]["password"].value;
  if (x == "") {
    alert("اكتبي البريد الإلكتروني");
    return false;
  }
  if (y == "") {
    alert("اكتبي كلمة المرور");
    return false;
  }
  window.location = "../index.html";
  return false;
}

function validateRegister() {
  var x = document.forms["registerForm"]["first_name"].value;
  var y = document.forms["registerForm"]["email"].value;
  var p1 = document.forms["registerForm"]["password"].value;
  var p2 = document.forms["registerForm"]["password2"].value;
  if (x == "") {
    alert("اكتبي الاسم الأول");
    return false;
  }
  if (y == "") {
    alert("اكتبي البريد الإلكتروني");
    return false;
  }
  if (p1 == "") {
    alert("اكتبي كلمة المرور");
    return false;
  }
  if (p1 != p2) {
    alert("كلمة المرور وتأكيدها مش زي بعض");
    return false;
  }
  alert("أهلًا " + x);
  window.location = "login.html";
  return false;
}

function validateContact() {
  var x = document.forms["contactForm"]["name"].value;
  var y = document.forms["contactForm"]["message"].value;
  if (x == "") {
    alert("اكتبي الاسم");
    return false;
  }
  if (y == "") {
    alert("اكتبي الرسالة");
    return false;
  }
  alert("شكرًا " + x);
  return false;
}

function findSize() {
  var mm = document.forms["sizeForm"]["mm"].value;
  var size = "مش موجود في الجدول";
  if (mm >= 45) {
    size = "٦";
  }
  if (mm >= 47) {
    size = "٨";
  }
  if (mm >= 49) {
    size = "١٠";
  }
  if (mm >= 51) {
    size = "١٢";
  }
  if (mm >= 53) {
    size = "١٤";
  }
  if (mm >= 55) {
    size = "مش موجود في الجدول";
  }
  document.getElementById("size").innerHTML = "مقاسك: " + size;
  return false;
}

function showPhoto1() {
  document.getElementById("photo").innerHTML = "<img class=\"photo\" src=\"../assets/images/products/dual-stone/01.jpg\" alt=\"خاتم الحجرين\">";
}

function showPhoto2() {
  document.getElementById("photo").innerHTML = "<img class=\"photo\" src=\"../assets/images/products/dual-stone/02.jpg\" alt=\"خاتم الحجرين\">";
}

function calcTotal() {
  var q1 = document.forms["qtyForm"]["q1"].value;
  var q2 = document.forms["qtyForm"]["q2"].value;
  var code = document.forms["cartForm"]["code"].value;
  var sum = q1 * 28450 + q2 * 21900;
  var discount = 0;
  if (code == "FIRST10") {
    discount = sum * 10 / 100;
  }
  document.getElementById("sum").innerHTML = sum + " ج.م";
  document.getElementById("discount").innerHTML = discount + " ج.م";
  document.getElementById("total").innerHTML = sum - discount + " ج.م";
}
