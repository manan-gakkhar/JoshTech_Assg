document.addEventListener('DOMContentLoaded', function() {
    // Video player functionality
    const video = document.querySelector('.video-player');
    const playButton = document.querySelector('.play-button');
    const playIcon = document.querySelector('.play-icon');
    const pauseIcon = document.querySelector('.pause-icon');

    if (video && playButton) {
        playButton.addEventListener('click', function() {
            if (video.paused) {
                video.play();
                playIcon.style.display = 'none';
                pauseIcon.style.display = 'block';
            } else {
                video.pause();
                playIcon.style.display = 'block';
                pauseIcon.style.display = 'none';
            }
        });

        // Reset play button when video ends
        video.addEventListener('ended', function() {
            playIcon.style.display = 'block';
            pauseIcon.style.display = 'none';
            video.currentTime = 0;
        });
    }
    
    // Testimonial slider functionality
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    let currentSlide = 0;
    let slideInterval;
    
    // Function to show a specific slide
    function showSlide(index) {
        // Hide all slides
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Remove active class from all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Show the selected slide and activate corresponding dot
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        
        // Update current slide index
        currentSlide = index;
    }
    
    // Function to show the next slide
    function nextSlide() {
        let next = currentSlide + 1;
        if (next >= slides.length) {
            next = 0;
        }
        showSlide(next);
    }
    
    // Start automatic slideshow
    function startSlideshow() {
        slideInterval = setInterval(nextSlide, 5000);
    }
    
    // Add click event listeners to dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            // Clear the automatic slideshow interval
            clearInterval(slideInterval);
            
            // Show the clicked slide
            showSlide(index);
            
            // Restart the automatic slideshow
            startSlideshow();
        });
    });
    
    // Initialize the slideshow
    if (slides.length > 0) {
        showSlide(0);
        startSlideshow();
    }
    
    // Modal Functionality
    const sendButton = document.getElementById('sendButton');
    const successModal = document.getElementById('successModal');
    const closeButton = document.querySelector('.close-button');
    
    if (sendButton && successModal) {
        // Open modal when Send button is clicked
        sendButton.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent form submission
            
            // Display the modal
            successModal.style.display = 'flex';
            
            // Prevent body scrolling
            document.body.classList.add('modal-open');
        });
        
        // Close modal when close button is clicked
        if (closeButton) {
            closeButton.addEventListener('click', function() {
                successModal.style.display = 'none';
                
                // Re-enable body scrolling
                document.body.classList.remove('modal-open');
            });
        }
        
        // Close modal when clicking outside the modal content
        window.addEventListener('click', function(event) {
            if (event.target === successModal) {
                successModal.style.display = 'none';
                
                // Re-enable body scrolling
                document.body.classList.remove('modal-open');
            }
        });
    }
    
    // Footer link tracking (optional)
    document.querySelectorAll(".footer a").forEach(link => {
        link.addEventListener("click", e => {
            console.log(`Footer link clicked: ${link.textContent}`);
        });
    });
});
