// Wait for the page to load
document.addEventListener("DOMContentLoaded", function() {
    
    // Select the box and the button
    const colorBox = document.getElementById("color-box");
    const changeColorBtn = document.getElementById("change-color-btn");

    // Function to create a random color
    function getRandomColor() {
        let symbols = "0123456789ABCDEF";
        let color = "#";
        
        // Loop 6 times to get 6 random characters for the hex code
        for (let i = 0; i < 6; i++) {
            let randomIndex = Math.floor(Math.random() * 16);
            color = color + symbols[randomIndex];
        }
        
        return color;
    }

    // Trigger the color change when the button is clicked
    changeColorBtn.onclick = function() {
        var newColor = getRandomColor();
        colorBox.style.backgroundColor = newColor;
    };

});
