const header = document.getElementById('header')
const title = document.getElementById('title')
const excerpt = document.getElementById('excerpt')
const profile_img = document.getElementById('profile_img')
const name = document.getElementById('name')
const date = document.getElementById('date')
const animated_bgs = document.querySelectorAll('.animated-bg')
const animated_bg_texts = document.querySelectorAll('.animated-bg-text')
setTimeout (getData, 2500)

function getData() {
  header.innerHTML = '<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREsrkrNuSgCoTE3oGDZ5CqpFs5ozB9E68KZF9peOBg0w&s=10" alt="Virat Kohli" />'
  profile_img. innerHTML = '<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTDyMsscrOvnAQvVfpm8SzgYjHx332-R9ORiQkx7g4qQ&s=10" alt="Profile" />'
  title.innerHTML = 'Greatest of All Time'
  excerpt. innerHTML = 'Virat Kohli is the IPLs all-time leading run-scorer and the only player to represent a single franchise Royal Challengers Bengaluru every season since 2008, leading them to back-to-back titles in 2025 and 2026'
  name.innerHTML = 'Virat Kohli'
  date.innerHTML = 'December 18, 2026'
  animated_bgs. forEach((bg) => bg.classList.remove('animated-bg'))
  animated_bg_texts. forEach((bg) => bg.classList.remove( 'animated-bg-text'))
}