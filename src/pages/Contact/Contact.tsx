import React, { useState } from 'react';
import styled from 'styled-components';
import { ContactFormData } from '../../types';
import { apiService } from '../../services/api/api';

// Styled Components (same as before)
const ContactPageContainer = styled.div`
  background-color: ${props => props.theme.colors.background};
`;

const HeroSection = styled.section`
  background: linear-gradient(135deg, ${props => props.theme.colors.primary.dark} 0%, ${props => props.theme.colors.primary.blue} 100%);
  color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.spacing.xl} ${props => props.theme.spacing.sm};
  text-align: center;
`;

const HeroContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const HeroTitle = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: ${props => props.theme.spacing.md};
  color: #ffffff;
  
  @media (min-width: 768px) {
    font-size: 3.5rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  color: ${props => props.theme.colors.neutral.gray300};
  line-height: 1.6;
`;

const MainContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${props => props.theme.spacing.xl} ${props => props.theme.spacing.sm};
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${props => props.theme.spacing.xl};

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const ContactInfoSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.lg};
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: ${props => props.theme.spacing.md};
`;

const ContactMethods = styled.div`
  display: flex;
  flex-direction: column;
  color: black;
  gap: ${props => props.theme.spacing.lg};
`;

const ContactMethod = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${props => props.theme.spacing.md};
  padding: ${props => props.theme.spacing.lg};
  background-color: ${props => props.theme.colors.neutral.white};
  border-radius: 12px;
  border-left: 4px solid ${props => props.theme.colors.primary.accent};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const ContactIcon = styled.div`
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary.blue} 0%, ${props => props.theme.colors.primary.dark} 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
  flex-shrink: 0;
`;

const ContactDetails = styled.div`
  color: black;
  flex: 1;
`;

const ContactMethodTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 600;
  color: black;
  margin-bottom: ${props => props.theme.spacing.xs};
`;

const ContactInfo = styled.p`
  font-size: 1rem;
  color: black;
  margin-bottom: ${props => props.theme.spacing.xs};
  color: black;
  line-height: 1.5;
`;

const BusinessHours = styled.div`
  margin-top: ${props => props.theme.spacing.md};
  background-color: ${props => props.theme.colors.primary.blue};
  padding: ${props => props.theme.spacing.lg};
  border-radius: 12px;
  border-left: 4px solid ${props => props.theme.colors.primary.accent};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const HoursTitle = styled.h4`
  font-size: 1.1rem;
  font-weight: 600;
  color: ${props => props.theme.colors.primary};
  margin-bottom: ${props => props.theme.spacing.xs};
`;

const HoursList = styled.div`
  display: flex;
  flex-direction: column;
  color: ${props => props.theme.colors.text.primary};
  gap: 4px;
`;

const HourItem = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.95rem;
  color: ${props => props.theme.colors.text.primary};
`;

// Form Section
const FormSection = styled.div`
  background-color: ${props => props.theme.colors.background};
  padding: ${props => props.theme.spacing.xl};
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border: 1px solid ${props => props.theme.colors.neutral.gray300};
`;

const FormTitle = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  color: black;
  margin-bottom: ${props => props.theme.spacing.lg};
  text-align: center;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.md};
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${props => props.theme.spacing.md};

  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.xs};
`;

const Label = styled.label`
  font-size: 1rem;
  font-weight: 600;
  color: black;
`;

const Input = styled.input`
  padding: ${props => props.theme.spacing.sm};
  border: 2px solid ${props => props.theme.colors.neutral.gray300};
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background-color: ${props => props.theme.colors.background};
  color: black;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary.blue};
    box-shadow: 0 0 0 3px rgba(30, 58, 138, 0.1);
  }

  &::placeholder {
    color: ${props => props.theme.colors.text.secondary};
  }
`;

const Select = styled.select`
  padding: ${props => props.theme.spacing.sm};
  border: 2px solid ${props => props.theme.colors.neutral.gray300};
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background-color: ${props => props.theme.colors.background};
  color: black;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary.blue};
    box-shadow: 0 0 0 3px rgba(30, 58, 138, 0.1);
  }
`;

const TextArea = styled.textarea`
  padding: ${props => props.theme.spacing.sm};
  border: 2px solid ${props => props.theme.colors.neutral.gray300};
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
  min-height: 120px;
  resize: vertical;
  background-color: ${props => props.theme.colors.background};
  color: black;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary.blue};
    box-shadow: 0 0 0 3px rgba(30, 58, 138, 0.1);
  }

  &::placeholder {
    color: ${props => props.theme.colors.text.secondary};
  }
`;

const SubmitButton = styled.button`
  background-color: ${props => props.theme.colors.primary.blue};
  color: white;
  padding: ${props => props.theme.spacing.md};
  border-radius: 8px;
  font-weight: 700;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  border: 2px solid ${props => props.theme.colors.primary.blue};
  margin-top: ${props => props.theme.spacing.sm};
  cursor: pointer;

  &:hover {
    background-color: ${props => props.theme.colors.primary.dark};
    border-color: ${props => props.theme.colors.primary.dark};
    transform: translateY(-2px);
  }

  &:disabled {
    background-color: ${props => props.theme.colors.neutral.gray300};
    border-color: ${props => props.theme.colors.neutral.gray300};
    cursor: not-allowed;
    transform: none;
  }
`;

const SuccessMessage = styled.div`
  background-color: #10b981;
  color: white;
  padding: ${props => props.theme.spacing.md};
  border-radius: 8px;
  text-align: center;
  font-weight: 600;
  margin-bottom: ${props => props.theme.spacing.md};
`;

const ErrorMessage = styled.div`
  background-color: #ef4444;
  color: white;
  padding: ${props => props.theme.spacing.md};
  border-radius: 8px;
  text-align: center;
  font-weight: 600;
  margin-bottom: ${props => props.theme.spacing.md};
`;

// Map Section
const MapSection = styled.section`
  margin-top: ${props => props.theme.spacing.xl};
  background-color: ${props => props.theme.colors.neutral.gray300};
  padding: ${props => props.theme.spacing.xl} ${props => props.theme.spacing.sm};
  border-radius: 12px;
`;

const MapContainer = styled.div`
  width: 100%;
  height: 400px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
`;

const MapIframe = styled.iframe`
  width: 100%;
  height: 100%;
  border: none;
`;

// Service options that match Strapi Enumeration
const SERVICES = [
  'Commercial Construction',
  'Interior Designing',
  'Project Planning & Consultation',
  'Road & Infrastructure Construction',
  'Other'
] as const;

// Updated Component
const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    message: '',
    service: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await apiService.submitContact(formData);
      setIsSubmitted(true);

      // Reset form after successful submission
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
        service: ''
      });

      // Hide success message after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit contact form');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ContactPageContainer>
      {/* Hero Section */}
      <HeroSection>
        <HeroContent>
          <HeroTitle>Contact Us</HeroTitle>
          <HeroSubtitle>
            Get in touch with our team to discuss your construction project. 
            We're here to answer your questions and provide expert guidance.
          </HeroSubtitle>
        </HeroContent>
      </HeroSection>

      <MainContent>
        <ContactGrid>
          {/* Contact Information */}
          <ContactInfoSection>
            <SectionTitle>Get In Touch</SectionTitle>
            <ContactMethods>
              <ContactMethod>
                <ContactIcon>📞</ContactIcon>
                <ContactDetails>
                  <ContactMethodTitle>Phone</ContactMethodTitle>
                  <ContactInfo>+92 XXX-XXXXXXX</ContactInfo>
                  <ContactInfo>+92 XXX-XXXXXXX</ContactInfo>
                </ContactDetails>
              </ContactMethod>

              <ContactMethod>
                <ContactIcon>📧</ContactIcon>
                <ContactDetails>
                  <ContactMethodTitle>Email</ContactMethodTitle>
                  <ContactInfo>contact@primebuild.com</ContactInfo>
                  <ContactInfo>info@primebuild.com</ContactInfo>
                </ContactDetails>
              </ContactMethod>

              <ContactMethod>
                <ContactIcon>📍</ContactIcon>
                <ContactDetails>
                  <ContactMethodTitle>Office Address</ContactMethodTitle>
                  <ContactInfo>123 Industrial Zone, Main Highway Road</ContactInfo>
                  <ContactInfo>City Name, Pakistan</ContactInfo>
                </ContactDetails>
              </ContactMethod>

              <BusinessHours>
                <HoursTitle>Business Hours</HoursTitle>
                <HoursList>
                  <HourItem>
                    <span>Monday - Friday:</span>
                    <span>8:00 AM - 6:00 PM</span>
                  </HourItem>
                  <HourItem>
                    <span>Saturday:</span>
                    <span>9:00 AM - 4:00 PM</span>
                  </HourItem>
                  <HourItem>
                    <span>Sunday:</span>
                    <span>Closed</span>
                  </HourItem>
                </HoursList>
              </BusinessHours>
            </ContactMethods>
          </ContactInfoSection>

          {/* Contact Form */}
          <FormSection>
            <FormTitle>Send Us a Message</FormTitle>
            
            {error && (
              <ErrorMessage>
                {error}
              </ErrorMessage>
            )}

            {isSubmitted && (
              <SuccessMessage>
                Thank you for your message! We'll get back to you within 24 hours.
              </SuccessMessage>
            )}

            <Form onSubmit={handleSubmit}>
              <FormRow>
                <FormGroup>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email address"
                    required
                  />
                </FormGroup>
              </FormRow>

              <FormRow>
                <FormGroup>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                  />
                </FormGroup>

                <FormGroup>
                  <Label htmlFor="service">Service Interested In *</Label>
                  <Select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select a service</option>
                    {SERVICES.map(service => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </Select>
                </FormGroup>
              </FormRow>

              <FormGroup>
                <Label htmlFor="message">Message *</Label>
                <TextArea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your project requirements..."
                  required
                />
              </FormGroup>

              <SubmitButton type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </SubmitButton>
            </Form>
          </FormSection>
        </ContactGrid>

        {/* Map Section */}
        <MapSection>
          <SectionTitle style={{ textAlign: 'center' ,color: '#000000'}}>
            Find Us
          </SectionTitle>
          <MapContainer>
            <MapIframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.518641048577!2d67.02824677555996!3d24.81381274511395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33c536ec7c997%3A0x2756d0b2b579f93f!2sKarachi%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="PrimeBuild Constructions Location"
            />
          </MapContainer>
        </MapSection>
      </MainContent>
    </ContactPageContainer>
  );
};

export default Contact;