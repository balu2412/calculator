var a=0,b=0,op=0
function calculator(a){
    if(a === 'C'){
        clearDisplay();
    } else {
        document.getElementById("display").value+=a;
    }
}
function operation(o){
    a=Number(document.getElementById("display").value);
    op=o;
    document.getElementById("display").value="";
}
function equal(){
    b=Number(document.getElementById("display").value);
    switch(op){
        case '+':c=a+b;
            document.getElementById("display").value=c;
            break;
        case '-':c=a-b;
            document.getElementById("display").value=c;
            break;
        case '*':c=a*b;
            document.getElementById("display").value=c;
            break;
        case '/':c=a/b;
            document.getElementById("display").value=c;
            break;
    }
}