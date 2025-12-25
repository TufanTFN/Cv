// Mapping inputs to preview elements
const inputs = {
    name: { in: 'in-name', out: 'out-name' },
    title: { in: 'in-title', out: 'out-title' },
    contact: { in: 'in-contact', out: 'out-contact' },
    summary: { in: 'in-summary', out: 'out-summary' },
    exp: { in: 'in-exp', out: 'out-exp' }
};

// Function to update preview
function updatePreview() {
    for (let key in inputs) {
        const inputEl = document.getElementById(inputs[key].in);
        const outputEl = document.getElementById(inputs[key].out);
        
        if (key === 'exp') {
            // Convert newlines to <br> for the experience section
            outputEl.innerHTML = inputEl.value.replace(/\n/g, '<br>');
        } else {
            outputEl.innerText = inputEl.value;
        }
    }
}

// Add event listeners to all inputs
Object.values(inputs).forEach(item => {
    document.getElementById(item.in).addEventListener('input', updatePreview);
});

// PDF Download Logic
function downloadPDF() {
    const element = document.getElementById('cv-page');
    const name = document.getElementById('in-name').value || 'Resume';
    
    const options = {
        margin: 0,
        filename: `${name}_CV.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(options).from(element).save();
}

// Initial call to set default values
updatePreview();