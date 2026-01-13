const alert = document.getElementById('alert')
const btnValidate = document.getElementById('btnSearch')

const error = document.getElementById('error')

// fonction de désactivation du bouton 
function disableButton(btnValidate) {
    btnValidate.disabled = true
    btnValidate.style.opacity = .8
    btnValidate.style.background = "gray"
    btnValidate.style.border = 0
    btnValidate.style.cursor = "not-allowed"
}
// fonction d'activation du bouton 
function enableBtn(btn) {
    btn.disabled = false
    btn.style.opacity = 1
    btn.style.background = "aqua"
    btn.style.color = '#101828'
    btn.style.cursor = "pointer"
    btn.addEventListener('mouseenter', () => {
        btn.style.color = '#101828'
        btn.style.background = "aqua"
        btn.style.border = '.5px solid aqua'
    })
    btn.addEventListener('mouseleave', () => {
        btn.style.color = 'aqua'
        btn.style.background = "#101828"
    })
}

export function showAlert(message, type) {
    disableButton(btnValidate)
    alert.innerText = message
    alert.classList.add('alert-active', type)
    alert.addEventListener('animationend', () => {
        alert.classList.remove("alert-active", "alert-success", "alert-error")
        enableBtn(btnValidate)
    }, { once: true })//once: true signifie que l'événement se produit une seule fois
}