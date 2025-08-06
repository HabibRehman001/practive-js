var fruits = ['apple' , 'mango' , 'orange' , 'peech'];
function showFruits (){
    var list = document.getElementById('fruitList')
    list.innerHTML = ''
    for(i=0;i<fruits.length;i++){
        var li = document.createElement('li')
        li.innerText = fruits[i]
        list.appendChild(li); 
    }
    
}
var fruits2 =  ["Apple", "Mango", "Avocado", "Banana", "Apricot"];
function countA(){
let counter = 0
for(i=0;i<fruits2.length;i++){
    if(fruits2[i].charAt(0) === 'A'){    
    counter++
    }
}
var div = document.getElementById('main2')
div.innerText = 'The number of A present in Array are ' + counter
}


var numbers = [23 , 15 , 85 , 74 , 45 , 65 ,66 , 65 ,96 ,98,,1012, 10213 ,1313.0 ,3210.5]
function largeNum(){
var main3 = document.getElementById('main3')
var num = 0
for(i=0;i<numbers.length;i++){
    for(j=i+1;j<numbers.length;j++){
        if (numbers[j] > numbers[i] ) {
            num = numbers[j]
        }
    }
}
main3.innerText = 'The Greatest number to exist in array is ' + num
}

var names = ["Ali", "Fardeen", "Sana", "Hassan", "Zoya", "Zeeshan"]
function printNames(){
    var list2 = document.getElementById('nameslist')
    for(var i=0;i<names.length;i++){
        if (names[i].length > 5) {
            var li = document.createElement('li')
            li.innerText = names[i]
            list2.appendChild(li); 
        }
    }
}

var names2 = ["ali", "fardeen", "sana", "usman", "laiba"]
function search(){
    var val = document.getElementsByClassName('inpt')[0].value.toLowerCase();
    var write = document.getElementById('main6')
    var flag = false
    for(i=0;i<names2.length;i++){
        if (names2[i] === val) {
            write.innerText = 'Name found at index ' + i
            flag = true
            break
        }
    }  
    if(flag == false){
    write.innerText = 'name donot exist'
}  
}



