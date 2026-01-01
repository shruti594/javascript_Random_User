var profileImg = document.querySelector('#profileImg')
var fullName = document.querySelector('#fullName')
var emailAdders = document.querySelector('#emailAdders')
var phoneNum = document.querySelector('#phoneNo')
var ageNo = document.querySelector('#ageNo')
var city = document.querySelector('#city')

profileImg.src = ''
fullName.innerHTML = ''
emailAdders.innerHTML = ''
phoneNum.innerHTML = ''
ageNo.innerHTML = ''
city.innerHTML = ''

async function getUser(){
    const res = await axios.get('https://randomuser.me/api/');
    console.log(res.data);  
    const user = res.data.results[0];

    profileImg.src = user.picture.large;
    fullName.innerText = `${user.name.first} ${user.name.last}`;
    emailAdders.innerText = user.email;
    phoneNum.innerText = user.phone;
    ageNo.innerText = user.dob.age;
    city.innerText = user.location.city;
}
getUser();
  