document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('clothImage');
    const imagePreview = document.getElementById('imagePreview');
    const styleButton = document.getElementById('styleButton');
    const styleResult = document.getElementById('styleResult');
    const uploadText = document.getElementById('uploadText');

    let uploadedImages = []; // Array to store uploaded image URLs or references

    // --- 1. Image Upload Logic ---
    fileInput.addEventListener('change', (event) => {
        // Clear previous previews and data
        imagePreview.innerHTML = '';
        uploadedImages = [];
        
        const files = event.target.files;
        if (files.length > 0) {
            uploadText.textContent = `Uploaded ${files.length} items.`;
            // Limit to a reasonable number for display
            const filesToProcess = Array.from(files).slice(0, 5); 

            filesToProcess.forEach(file => {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const img = document.createElement('img');
                    img.src = e.target.result;
                    img.alt = 'Uploaded clothing item';
                    
                    // Simple animation class for image (fade-in-up is assumed to be in style.css)
                    img.classList.add('fade-in-up'); 
                    imagePreview.appendChild(img);
                    uploadedImages.push(e.target.result); // Store for potential use
                };
                reader.readAsDataURL(file);
            });
        } else {
            uploadText.textContent = "Tap to Upload Clothing Images";
        }
    });

    // --- 2. Outfit Generation Logic (Mockup) ---
    styleButton.addEventListener('click', () => {
        // Check if images are uploaded
        if (uploadedImages.length === 0) {
            styleResult.innerHTML = `
                <div class="initial-message">
                    <i class="fas fa-exclamation-triangle" style="color: var(--accent-color);"></i>
                    <p>Please upload at least one clothing item first!</p>
                </div>
            `;
            return;
        }

        // Disable button and show loading state
        styleButton.disabled = true;
        styleButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating Style...';
        styleResult.innerHTML = '<div class="initial-message"><i class="fas fa-circle-notch fa-spin"></i><p>Analyzing Wardrobe...</p></div>';

        // Simulate AI/Algorithm processing time (2 seconds)
        setTimeout(() => {
            // Re-enable button
            styleButton.disabled = false;
            styleButton.innerHTML = '<i class="fas fa-magic"></i> MY STYLE FOR TODAY';

            // --- Mock Outfit Generation with All New Features ---
            const outfitSuggestions = [
                {
                    theme: "Casual Street Vibe 👟",
                    description: "Perfect for a chill day out or catching up with friends. Comfort meets trendy style.",
                    items: [
                        { name: "White Oversized Tee", src: "images/tee.jpg" },
                        { name: "Distressed Denim Jeans", src: "images/jeans.jpg" },
                        { name: "Beanie or Baseball Cap", src: "images/cap.jpg" }
                    ],
                    makeup: {
                        look: "Effortless Glow",
                        tip: "Focus on dewy skin, feathered brows, and a nude lip gloss. Keep the eyeliner minimal or skip it."
                    },
                    photoAngle: {
                        angle: "The Low Angle Shot 📷",
                        tip: "Shoot from a slightly lower angle to elongate your legs and capture the full street ambiance."
                    },
                    songReference: {
                        title: "Cool Kids - Echosmith (Chorus)",
                        vibe: "Indie Pop/Chill"
                    }
                },
                {
                    theme: "Soft Academia Aesthetic ☕",
                    description: "Ideal for school, library visits, or a cute coffee date. Smart and cozy layers.",
                    items: [
                        { name: "Knit Cardigan", src: "images/cardigan.jpg" },
                        { name: "Pleated Skirt/Chinos", src: "images/skirt.jpg" },
                        { name: "Loafers or Platform Boots", src: "images/boots.jpg" }
                    ],
                    makeup: {
                        look: "Cozy Blush",
                        tip: "Use warm, matte browns for eye shadow, a rosy blush applied high on the cheeks, and a softly tinted lip balm."
                    },
                    photoAngle: {
                        angle: "The Detail Shot (Close-up) 🖼️",
                        tip: "Focus on the layering details—your hands holding a book or coffee, showing the texture of the cardigan."
                    },
                    songReference: {
                        title: "Sweater Weather - The Neighbourhood (Intro)",
                        vibe: "Alternative/Vaporwave"
                    }
                },
                {
                    theme: "Sporty Pop Look 🤸‍♀️",
                    description: "High energy, comfortable movement. Ready for an active day or just looking effortlessly cool.",
                    items: [
                        { name: "Colour-Block Sweatshirt", src: "images/sweatshirt.jpg" },
                        { name: "Bike Shorts/Joggers", src: "images/shorts.jpg" },
                        { name: "Bright Sneakers", src: "images/sneakers.jpg" }
                    ],
                    makeup: {
                        look: "Graphic & Bold",
                        tip: "Use a pop of color (like neon or electric blue) for graphic eyeliner. Keep the foundation lightweight and the lips neutral."
                    },
                    photoAngle: {
                        angle: "The Action Shot 🏃‍♀️",
                        tip: "Capture yourself mid-movement (jumping, running, or a dynamic pose) to show off the outfit's energy."
                    },
                    songReference: {
                        title: "Vibez - DaBaby (Upbeat Section)",
                        vibe: "Hip Hop/Energetic"
                    }
                }
            ];

            // Randomly pick one outfit
            const randomIndex = Math.floor(Math.random() * outfitSuggestions.length);
            const selectedOutfit = outfitSuggestions[randomIndex];

            // Generate HTML for the outfit items (using uploaded images as placeholders for a real app)
            let outfitImagesHTML = uploadedImages.slice(0, 3).map((imgSrc, index) => {
                // Faux AI match - Uses the uploaded image but labels it based on the suggestion
                const item = selectedOutfit.items[index] || { name: "Accessory Match", src: imgSrc };
                return `
                    <div style="text-align: center;">
                        <img src="${imgSrc}" alt="${item.name}" title="${item.name}">
                        <p style="font-size: 0.75rem; color: #888;">${item.name}</p>
                    </div>
                `;
            }).join('');


            // Display the complete result
            styleResult.innerHTML = `
                <div class="outfit-card">
                    <h3>✨ Today's Vibe: ${selectedOutfit.theme}</h3>
                    <p>${selectedOutfit.description}</p>
                    
                    <div class="outfit-images">${outfitImagesHTML}</div>
                    
                    <div class="recommendation-section">
                        <hr style="margin: 20px auto; border-color: var(--primary-color);">

                        <h4><i class="fas fa-palette"></i> Makeup Match: ${selectedOutfit.makeup.look}</h4>
                        <p style="font-size: 0.9rem;">Tip: ${selectedOutfit.makeup.tip}</p>
                        
                        <h4><i class="fas fa-camera"></i> Photo Angle: ${selectedOutfit.photoAngle.angle}</h4>
                        <p style="font-size: 0.9rem;">Tip: ${selectedOutfit.photoAngle.tip}</p>

                        <h4><i class="fas fa-music"></i> OOTD Soundtrack: ${selectedOutfit.songReference.title}</h4>
                        <p style="font-size: 0.9rem; margin-bottom: 0;">Vibe: **${selectedOutfit.songReference.vibe}**</p>
                    </div>

                    <p style="margin-top: 25px; font-weight: 700; color: var(--accent-color); font-size: 1.1rem;">
                        <i class="fas fa-heart"></i> Get Ready to Slay!
                    </p>
                </div>
            `;
            
        }, 2000); // 2 second delay
    });
});