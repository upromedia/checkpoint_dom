const plusBtns = document.getElementsByClassName('fa-plus-circle')
const minusBtns = document.getElementsByClassName('fa-minus-circle')
const likeBtns = document.getElementsByClassName('fa-heart')
const delBtns = document.getElementsByClassName('fa-trash-alt')

for (let btn of plusBtns) {
    btn.addEventListener('click',function(){    
        const qte = this.parentElement.querySelector('.quantity')
        qte.textContent= parseInt(qte.textContent) +1
        calculTotal()
    })

}
for (let btn of minusBtns) {
    
   
    btn.addEventListener('click',function(){  
        const qte = this.parentElement.querySelector('.quantity')
        if(parseInt(qte.textContent)!= 0){  
             qte.textContent= parseInt(qte.textContent) -1
             calculTotal()
    }
    })
}

for (let btn of likeBtns) {
    btn.addEventListener('click',function(){
        if(this.style.color=='red'){
            this.style.color= 'black'
        }
        else{
            this.style.color='red'
        }
    })
}

for (let btn of delBtns) {
    btn.addEventListener('click',function(){
        this.parentElement.parentElement.parentElement.parentElement.remove()
        calculTotal()
    })
}

function calculTotal() {
    const qtes=document.getElementsByClassName('quantity')
    const uprices = document.getElementsByClassName('unit-price')
    var sum = 0
    for (let i = 0; i < qtes.length; i++) {
       sum+= parseInt(qtes[i].textContent)* parseFloat(uprices[i].textContent.slice(0, -2))  
    }
    document.querySelector('.total').textContent=sum.toString()+' $'
}