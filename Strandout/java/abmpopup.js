//==========OPEN==========//
const showModal = (openButton, modalContent) =>{
    const openBtn = document.getElementById(openButton),
    modalContainer = document.getElementById(modalContent)
    
    if(openBtn && modalContainer){
        openBtn.addEventListener('click', ()=>{
            modalContainer.classList.add('show-modal')
        })
    }
}
showModal('abm-popup','abm-container',);
showModal('stem-popup', 'stem-container');
showModal('humss-popup', 'humss-container');
showModal('gas-popup', 'gas-container');

//==========CLOSE==========//

const closeBtn = document.querySelectorAll('.close-modal');

function closeModal() {
    const modalContainer = event.target.closest('.abm__container, .stem__container, .humss__container, .gas__container');
    if (modalContainer) {
        modalContainer.classList.remove('show-modal');
    }
}

closeBtn.forEach(c => c.addEventListener('click', closeModal));