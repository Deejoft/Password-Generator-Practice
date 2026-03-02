var pass = document.getElementById('password')
var msq = document.getElementById('message')
var str = document.getElementById('strength')


pass.addEventListener('input', () => {
    if(pass.value.length >0){
        msq.style.display = "Block";

    }else{
        msq.style.display = "none";
    }
    if(pass.value.length < 4){
        str.innerHTML = "Weak";
        pass.style.borderColor="red"
        msq.style.color = "red"
    }else if(pass.value.length >= 4 && pass.value.length < 8){
        str.innerHTML = 'medium';
        pass.style.borderColor="yellow"
        msq.style.color = "yellow"
    }else if(pass.value.length >= 8){
        str.innerHTML = 'strong';
        pass.style.borderColor="green"
        msq.style.color = "green"
    } 
})