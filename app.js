/* Umumiy sahna ko'rinishi */
body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: linear-gradient(135deg, #74ebe1, #4a90e2);
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    margin: 0;
}

/* Oyna (Card) dizayni */
.card {
    background: white;
    padding: 30px;
    border-radius: 15px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.1);
    text-align: center;
    width: 320px;
}

h2 {
    color: #333;
    margin-bottom: 5px;
}

p {
    color: #666;
    font-size: 14px;
    margin-bottom: 20px;
}

/* Kiritish maydoni */
input {
    width: 100%;
    padding: 12px;
    margin-bottom: 15px;
    border: 2px solid #ddd;
    border-radius: 8px;
    font-size: 16px;
    box-sizing: border-box;
    outline: none;
    transition: 0.3s;
}

input:focus {
    border-color: #4a90e2;
}

/* Tugma */
button {
    width: 100%;
    padding: 12px;
    background-color: #4a90e2;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 16px;
    cursor: pointer;
    font-weight: bold;
    transition: 0.2s;
}

button:hover {
    background-color: #357abd;
}

/* Natija chiqadigan joy */
.result-box {
    margin-top: 20px;
    padding: 12px;
    border-radius: 8px;
    font-size: 18px;
    font-weight: bold;
    display: none; /* Boshida yashirin turadi */
}

/* Juft va toq uchun dinamik ranglar */
.even {
    background-color: #e6f4ea;
    color: #137333;
    border: 1px solid #dadce0;
}

.odd {
    background-color: #fce8e6;
    color: #c5221f;
    border: 1px solid #dadce0;
}
