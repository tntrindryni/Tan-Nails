// Nail art designs with prices
const nailArtDesigns = {
    'classic-french': { name: 'Classic French', price: 120000 },
    'floral-art': { name: 'Floral Art', price: 200000 },
    'marble-effect': { name: 'Marble Effect', price: 160000 },
    'geometric': { name: 'Geometric Pattern', price: 150000 },
    'crystal-elegant': { name: 'Crystal Elegant', price: 250000 },
    'sfumato-nails': { name: 'Sfumato Nails', price: 250000 },
    'glitter-nails': { name: 'Glitter Nails', price: 250000 },
    'animal-print': { name: 'Animal Print Nails', price: 250000 },
    'stained-glass': { name: 'Stained Glass Nails', price: 250000 },
    'aurora-nails': { name: 'Aurora Nails', price: 250000 },
    'mermaid-nails': { name: 'Mermaid Nails', price: 250000 },
    'gothic-nails': { name: 'Gothic Nails', price: 250000 }
};

// Selected design
let selectedDesign = null;

document.addEventListener('DOMContentLoaded', function() {
    
    // View designs button
    const viewDesignsBtn = document.getElementById('viewDesignsBtn');
    if (viewDesignsBtn) {
        viewDesignsBtn.addEventListener('click', function() {
            document.getElementById('nail-art').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Nail art selection
    const nailArtCards = document.querySelectorAll('.nail-art-card');
    nailArtCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove selected class from all cards
            nailArtCards.forEach(c => c.classList.remove('selected'));
            
            // Add selected class to clicked card
            this.classList.add('selected');
            
            // Set selected design
            selectedDesign = this.getAttribute('data-design');
        });
    });
});