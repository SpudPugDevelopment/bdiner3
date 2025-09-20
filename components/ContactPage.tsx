"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MapPin } from 'lucide-react';
import { Phone } from 'lucide-react';
import { Mail } from 'lucide-react';
import { Clock } from 'lucide-react';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for your message! We\'ll get back to you soon.');
        setFormData({
            name: '',
            email: '',
            phone: '',
            subject: '',
            message: '',
        });
    };

    return (
        <main className='py-12 sm:py-16 bg-card'>
          {/* Black line at top spanning 75% of page width */}
          <div className='w-3/4 mx-auto h-1 bg-black mb-6 sm:mb-8'></div>
    
          <div className='container mx-auto px-4'>
            <div className='text-center mb-8 sm:mb-12'>
              <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-primary retro-text'>
                CONTACT US
              </h1>
              <p className='text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto px-4'>
                Questions? Comments? Large parties? We'd love to hear from you!
              </p>
            </div>
    
            <div className='grid lg:grid-cols-2 gap-8 sm:gap-12'>
              {/* Contact Form */}
              <Card className='p-6 sm:p-8 bg-gradient-to-br from-primary/10 to-accent/10 border-2 border-primary/20'>
                <h2 className='text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-primary retro-text'>
                  Send us a Message
                </h2>
    
                <form onSubmit={handleSubmit} className='space-y-4 sm:space-y-6'>
                  <div className='grid sm:grid-cols-2 gap-4'>
                    <div>
                      <label htmlFor='name' className='block text-sm font-medium text-primary mb-2'>Name *</label>
                      <input
                        id='name'
                        name='name'
                        type='text'
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder='Your full name'
                        className='w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-primary/30 rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors text-sm sm:text-base'
                      />
                    </div>
                    <div>
                      <label htmlFor='email' className='block text-sm font-medium text-primary mb-2'>Email *</label>
                      <input
                        id='email'
                        name='email'
                        type='email'
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder='your.email@example.com'
                        className='w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-primary/30 rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors text-sm sm:text-base'
                      />
                    </div>
                  </div>

                  <div className='grid sm:grid-cols-2 gap-4'>
                    <div>
                      <label htmlFor='phone' className='block text-sm font-medium text-primary mb-2'>Phone</label>
                      <input
                        id='phone'
                        name='phone'
                        type='tel'
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder='(555) 123-4567'
                        className='w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-primary/30 rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors text-sm sm:text-base'
                      />
                    </div>
                    <div>
                      <label htmlFor='subject' className='block text-sm font-medium text-primary mb-2'>Subject *</label>
                      <input
                        id='subject'
                        name='subject'
                        type='text'
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        placeholder='What is this about?'
                        className='w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-primary/30 rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors text-sm sm:text-base'
                      />
                    </div>
                  </div>
    
                  <div>
                    <label
                      htmlFor='message'
                      className='block text-sm font-medium text-primary mb-2'
                    >
                      Message *
                    </label>
                    <textarea
                      id='message'
                      name='message'
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className='w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-primary/30 rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors text-sm sm:text-base'
                      placeholder='Tell us more about your inquiry...'
                    />
                  </div>
    
                  <Button type='submit' className='w-full neon-glow text-base sm:text-lg py-2 sm:py-3'>
                    Send Message
                  </Button>
                </form>
              </Card>
    
              {/* Contact Information */}
              <div className='space-y-6 sm:space-y-8'>
                <Card className='p-6 sm:p-8 bg-gradient-to-br from-accent/10 to-primary/10 border-2 border-accent/20'>
                  <h3 className='text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-primary retro-text'>
                    Visit Us
                  </h3>
    
                  <div className='space-y-4 sm:space-y-6'>
                    <div className='flex items-start space-x-3 sm:space-x-4'>
                      <MapPin
                        className='text-primary mt-1 flex-shrink-0'
                        size={20}
                      />
                      <div>
                        <h4 className='font-semibold text-primary mb-1 text-sm sm:text-base'>Address</h4>
                        <p className='text-muted-foreground text-sm sm:text-base'>
                          11570 Highway 9<br />
                          Brookdale, CA 90210
                        </p>
                      </div>
                    </div>
    
                    <div className='flex items-start space-x-3 sm:space-x-4'>
                      <Phone
                        className='text-primary mt-1 flex-shrink-0'
                        size={20}
                      />
                      <div>
                        <h4 className='font-semibold text-primary mb-1 text-sm sm:text-base'>Phone</h4>
                        <p className='text-muted-foreground text-sm sm:text-base'>831.609.6126</p>
                      </div>
                    </div>
    
                    <div className='flex items-start space-x-3 sm:space-x-4'>
                      <Mail className='text-primary mt-1 flex-shrink-0' size={20} />
                      <div>
                        <h4 className='font-semibold text-primary mb-1 text-sm sm:text-base'>Email</h4>
                        <p className='text-muted-foreground text-sm sm:text-base'>
                          info@brookdalediner.com
                        </p>
                      </div>
                    </div>
    
                    <div className='flex items-start space-x-3 sm:space-x-4'>
                      <Clock
                        className='text-primary mt-1 flex-shrink-0'
                        size={20}
                      />
                      <div>
                        <h4 className='font-semibold text-primary mb-1 text-sm sm:text-base'>Hours</h4>
                        <div className='text-muted-foreground text-sm sm:text-base'>
                          <p className='font-medium'>Wednesday - Sunday</p>
                          <p>Breakfast: 7am - 2pm</p>
                          <p>Dinner: 2pm - 10pm</p>
                          <p className='text-xs sm:text-sm mt-2 text-muted-foreground/80'>
                            Closed Monday & Tuesday
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
    
                <Card className='p-6 sm:p-8 bg-gradient-to-br from-primary/5 to-accent/5 border-2 border-primary/10'>
                  <h3 className='text-xl sm:text-2xl font-bold mb-4 text-primary retro-text'>
                    Quick Tips
                  </h3>
                  <ul className='space-y-3 text-muted-foreground text-sm sm:text-base'>
                    <li className='flex items-start space-x-2'>
                      <span className='text-primary font-bold'>•</span>
                      <span>
                        For large parties (8+ people), please call ahead for
                        reservations
                      </span>
                    </li>
                    <li className='flex items-start space-x-2'>
                      <span className='text-primary font-bold'>•</span>
                      <span>
                        We accept walk-ins but recommend calling during peak hours
                      </span>
                    </li>
                    <li className='flex items-start space-x-2'>
                      <span className='text-primary font-bold'>•</span>
                      <span>
                        Special dietary requests? Let us know in your message!
                      </span>
                    </li>
                    <li className='flex items-start space-x-2'>
                      <span className='text-primary font-bold'>•</span>
                      <span>
                        Follow us on social media for daily specials and updates
                      </span>
                    </li>
                  </ul>
                </Card>
              </div>
            </div>
          </div>
        </main>
      );
    }