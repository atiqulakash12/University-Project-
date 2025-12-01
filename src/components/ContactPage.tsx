import { useState } from "react";
import { toast } from "sonner";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    toast.success("Message sent successfully! We'll get back to you soon.");
    
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Get in touch with Excellence University. We're here to help with your questions and inquiries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subject *
              </label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Select a subject</option>
                <option value="admissions">Admissions Inquiry</option>
                <option value="academics">Academic Information</option>
                <option value="financial">Financial Aid</option>
                <option value="campus">Campus Life</option>
                <option value="technical">Technical Support</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message *
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Please describe your inquiry in detail..."
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Information */}
        <div className="space-y-8">
          {/* Contact Details */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h2>
            <div className="space-y-6">
              <ContactItem
                icon="📍"
                title="Address"
                details={[
                  "Excellence University",
                  "123 University Avenue",
                  "Academic City, AC 12345"
                ]}
              />
              <ContactItem
                icon="📞"
                title="Phone"
                details={[
                  "Main Office: +1 (555) 123-4567",
                  "Admissions: +1 (555) 123-4568",
                  "Student Services: +1 (555) 123-4569"
                ]}
              />
              <ContactItem
                icon="✉️"
                title="Email"
                details={[
                  "info@excellenceuniversity.edu",
                  "admissions@excellenceuniversity.edu",
                  "support@excellenceuniversity.edu"
                ]}
              />
              <ContactItem
                icon="🕒"
                title="Office Hours"
                details={[
                  "Monday - Friday: 8:00 AM - 6:00 PM",
                  "Saturday: 9:00 AM - 2:00 PM",
                  "Sunday: Closed"
                ]}
              />
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Links</h2>
            <div className="grid grid-cols-1 gap-4">
              <QuickLink
                icon="📝"
                title="Admissions"
                description="Apply for undergraduate and graduate programs"
              />
              <QuickLink
                icon="💰"
                title="Financial Aid"
                description="Learn about scholarships and financial assistance"
              />
              <QuickLink
                icon="🏠"
                title="Campus Tours"
                description="Schedule a visit to our beautiful campus"
              />
              <QuickLink
                icon="📚"
                title="Academic Support"
                description="Get help with your academic journey"
              />
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-red-900 mb-2">Emergency Contact</h3>
            <p className="text-red-700 mb-2">For campus emergencies, call:</p>
            <p className="text-2xl font-bold text-red-900">+1 (555) 911-HELP</p>
            <p className="text-sm text-red-600 mt-2">Available 24/7</p>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="mt-16 bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Find Us</h2>
        <div className="h-96 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">🗺️</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Interactive Campus Map</h3>
            <p className="text-gray-600">Map integration would be implemented here</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactItem({ icon, title, details }: any) {
  return (
    <div className="flex items-start space-x-4">
      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
        <span className="text-xl">{icon}</span>
      </div>
      <div>
        <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
        {details.map((detail: string, index: number) => (
          <p key={index} className="text-gray-600 text-sm">{detail}</p>
        ))}
      </div>
    </div>
  );
}

function QuickLink({ icon, title, description }: any) {
  return (
    <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
      <div className="text-xl">{icon}</div>
      <div>
        <h4 className="font-medium text-gray-900">{title}</h4>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  );
}
