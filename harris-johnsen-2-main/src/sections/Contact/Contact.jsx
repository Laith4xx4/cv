import { useState } from 'react';
import styles from './ContactStyles.module.css';
import { submitContactForm } from '../../config/api';

function Contact() {
  // حالة بيانات النموذج (State for form data)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  // حالة إرسال النموذج (State for submission status)
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', or null (نجاح، خطأ، أو لا شيء)

  // معالج لتغييرات المدخلات (Handler for input changes)
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // معالج لإرسال النموذج (Handler for form submission)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // إرسال بيانات النموذج إلى الـ API (Submit form data to the API)
      await submitContactForm(formData);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' }); // إعادة تعيين النموذج بعد النجاح (Reset form on success)
    } catch (error) {
      console.error('خطأ في إرسال النموذج:', error); // Form submission error
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className={styles.container}>
      <h1 className="sectionTitle">Contact</h1>
      <form onSubmit={handleSubmit}>
        {/* حقل إدخال الاسم (Name Input) */}
        <div className="formGroup">
          <label htmlFor="name" hidden>
            Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
        </div>
        {/* حقل إدخال البريد الإلكتروني (Email Input) */}
        <div className="formGroup">
          <label htmlFor="email" hidden>
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
        </div>
        {/* حقل إدخال الرسالة (Message Textarea) */}
        <div className="formGroup">
          <label htmlFor="message" hidden>
            Message
          </label>
          <textarea
            name="message"
            id="message"
            placeholder="Message"
            value={formData.message}
            onChange={handleInputChange}
            required></textarea>
        </div>
        
        {/* رسالة النجاح (Success Message) */}
        {submitStatus === 'success' && (
          <div className="success-message" style={{ color: 'green', marginBottom: '1rem' }}>
            Message sent successfully!
          </div>
        )}
        
        {/* رسالة الخطأ (Error Message) */}
        {submitStatus === 'error' && (
          <div className="error-message" style={{ color: 'red', marginBottom: '1rem' }}>
            Failed to send message. Please try again.
          </div>
        )}
        
        {/* زر الإرسال (Submit Button) */}
        <input 
          className="hover btn" 
          type="submit" 
          value={isSubmitting ? 'Sending...' : 'Submit'}
          disabled={isSubmitting}
        />
      </form>
    </section>
  );
}

export default Contact;
