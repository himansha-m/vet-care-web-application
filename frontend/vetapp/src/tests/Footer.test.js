import { render, screen } from '@testing-library/react';
import Footer from '../components/Footer';

test('renders Footer with logo, text, and social media icons', () => {
    render(<Footer />);
  
    // Check if the logo is displayed
    const logo = screen.getByAltText('VetCare Logo');
    expect(logo).toBeInTheDocument();
    
    // Check if the "All rights reserved" text is displayed
    const text = screen.getByText(/All rights reserved @VetCare/i);
    expect(text).toBeInTheDocument();
  
    // Check if the social media icons are present by aria-label
    const facebookIcon = screen.getByLabelText(/facebook social icon/i);
    const instagramIcon = screen.getByLabelText(/instagram social icon/i);
    const pinterestIcon = screen.getByLabelText(/pinterest social icon/i);
    const youtubeIcon = screen.getByLabelText(/youtube social icon/i);
  
    expect(facebookIcon).toBeInTheDocument();
    expect(instagramIcon).toBeInTheDocument();
    expect(pinterestIcon).toBeInTheDocument();
    expect(youtubeIcon).toBeInTheDocument();
  });
  