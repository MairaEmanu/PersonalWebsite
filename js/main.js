const greetings = [
    "Hello",
    "Hallo",
    "Hola",
    "Bonjour",
    "Ciao",
    "안녕하세요"
  ];
  
  const typingElement = document.getElementById("typing-greeting");
  
  const typingSpeed = 200;   
  const pauseAfter = 1200;   
  const pauseBefore = 400;   
  
  let wordIndex = 0;
  let charIndex = 0;
  
  function typeGreeting() {
    const currentWord = greetings[wordIndex];
  
    if (charIndex < currentWord.length) {
      typingElement.textContent += currentWord.charAt(charIndex);
      charIndex++;
      setTimeout(typeGreeting, typingSpeed);
    } else {
      setTimeout(eraseGreeting, pauseAfter);
    }
  }
  
  function eraseGreeting() {
    if (charIndex > 0) {
      typingElement.textContent = typingElement.textContent.slice(0, -1);
      charIndex--;
      setTimeout(eraseGreeting, typingSpeed / 2);
    } else {
      wordIndex = (wordIndex + 1) % greetings.length;
      setTimeout(typeGreeting, pauseBefore);
    }
  }
  
 
  typeGreeting();
  