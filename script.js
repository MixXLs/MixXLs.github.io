window.addEventListener('scroll', function () {
    const video = document.querySelector('.background-video');
    const content = document.querySelector('.content');
    const img = document.querySelector('.img img');
    const buttonGithub = document.querySelector('.button-github');

    if (window.scrollY > 0) {
        video.style.opacity = '0'; // ทำให้วิดีโอจางลง
        content.classList.add('scrolled'); // เพิ่มคลาสเพื่อเปลี่ยนสีข้อความ
        img.style.opacity = '0'; // ทำให้ภาพจางลง
        buttonGithub.style.opacity = '0'; // ทำให้ปุ่ม GitHub จางลง
        document.body.style.backgroundColor = '#000'; // เปลี่ยนพื้นหลังเป็นสีดำ
    } else {
        video.style.opacity = '1'; // คืนวิดีโอให้ชัด
        content.classList.remove('scrolled'); // ลบคลาสที่เปลี่ยนสีข้อความ
        img.style.opacity = '1'; // คืนภาพให้ชัด
        buttonGithub.style.opacity = '1'; // คืนปุ่ม GitHub ให้ชัด
        document.body.style.backgroundColor = ''; // คืนพื้นหลังเป็นค่าปกติ
    }
});

