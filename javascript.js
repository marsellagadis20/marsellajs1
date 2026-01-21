function logDescriptionLength() {
    const description = document.getElementById('description').value;
    const length = description.length;
    console.log('Description length:', length);
}


function submitBiodata() {
    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const hobby = document.getElementById('hobby').value;
    const description = document.getElementById('description').value;


    if (!name || !age || !hobby || !description) {
        alert('Please fill in all fields!');
        return;
    }

    
    document.getElementById('previewName').innerText = name;
    document.getElementById('previewAge').innerText = age;
    document.getElementById('previewHobby').innerText = hobby;
    document.getElementById('previewDescription').innerText = description;
    document.getElementById('preview').style.display = 'block';


    alert('Biodata submitted successfully!');
}