$(document).ready(function() {
    // Initialize variables
    let currentStep = 1;
    let selectedTheme = null;
    
    // Step navigation
    function showStep(step) {
        $('.wizard-step').removeClass('active');
        $(`#step${step}`).addClass('active');
        
        // Update progress indicator
        $('.progress-indicator li').removeClass('active');
        $(`#step${step}-indicator`).addClass('active');
        
        currentStep = step;
    }
    
    // Theme selection
    $('.theme-card').click(function() {
        $('.theme-card').removeClass('selected');
        $(this).addClass('selected');
        selectedTheme = $(this).data('theme');
    });
    
    // SKU checkbox toggle
    $('#sku-check').change(function() {
        if($(this).is(':checked')) {
            $('#product-sku').prop('disabled', false);
        } else {
            $('#product-sku').prop('disabled', true);
        }
    });
    
    // HSN checkbox toggle
    $('#hsn-check').change(function() {
        if($(this).is(':checked')) {
            $('#product-hsn').prop('disabled', false);
        } else {
            $('#product-hsn').prop('disabled', true);
        }
    });
    
    // Image preview
    $('#product-images').change(function(e) {
        const files = e.target.files;
        const previewContainer = $('.image-preview');
        previewContainer.empty();
        
        if(files.length > 0) {
            for(let i = 0; i < files.length; i++) {
                const reader = new FileReader();
                
                reader.onload = function(event) {
                    previewContainer.append(`
                        <img src="${event.target.result}" class="image-preview-item" alt="Preview">
                    `);
                }
                
                reader.readAsDataURL(files[i]);
            }
        }
    });
    
    // Next button click handlers
    $('#step1-next').click(function() {
        if(!selectedTheme) {
            alert('Please select a theme before continuing.');
            return;
        }
        showStep(2);
    });
    
    $('#step2-next').click(function() {
        if(!$('#product-type').val()) {
            alert('Product type is required.');
            return;
        }
        showStep(3);
    });
    
    // Back buttons
    $('.back-btn').click(function() {
        const step = $(this).data('step');
        showStep(step);
    });
    
    // Finish button
    $('#finish-btn').click(function() {
        // Validate required fields
        if(!$('#product-name').val()) {
            alert('Product name is required.');
            return;
        }
        
        if(!$('#net-price').val()) {
            alert('Net price is required.');
            return;
        }
        
        if(!$('#list-price').val()) {
            alert('List price is required.');
            return;
        }
        
        if(!$('#stock-level').val()) {
            alert('Stock level is required.');
            return;
        }
        
        // In a real app, you would submit the form data here
        // For demo purposes, we'll show a success modal
        $('#successModal').modal('show');
    });
    
    // Initialize the first step
    showStep(1);
});