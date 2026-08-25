// Main Interactive Logic for SportsConnect Platform
document.addEventListener('DOMContentLoaded', () => {
    // Auto-dismiss alerts after 4 seconds
    setTimeout(() => {
        const alerts = document.querySelectorAll('.alert-dismissible');
        alerts.forEach(alert => {
            const bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        });
    }, 4000);

    // Interactive Court Slot Selector Logic
    const slotBtns = document.querySelectorAll('.slot-btn:not(.disabled)');
    const selectedSlotInput = document.getElementById('selected_start_time');
    
    slotBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            slotBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            if (selectedSlotInput) {
                selectedSlotInput.value = btn.dataset.time;
            }
        });
    });
});
