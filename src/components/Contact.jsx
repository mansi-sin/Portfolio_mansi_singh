import React from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail } from 'lucide-react';

const ContactInfo = ({ icon: Icon, title, value }) => (
  <div className="flex items-center space-x-6 p-6 solid-card">
    <div className="w-12 h-12 rounded-none bg-orange-50 border border-orange-100 flex items-center justify-center">
      <Icon className="text-orange-600" size={24} />
    </div>
    <div>
      <p className="text-sm text-zinc-500 font-bold uppercase tracking-wider">{title}</p>
      <p className="text-zinc-900 font-medium">{value}</p>
    </div>
  </div>
);

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl font-black mb-6 text-zinc-900 tracking-tight">Let's <span className="text-accent">Collaborate</span></h2>
            <p className="text-zinc-600 text-lg mb-12">
              I'm currently looking for new opportunities and my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-6">
              <ContactInfo
                icon={Mail}
                title="Email"
                value="mansisingh.gita@gmail.com"
              />
              <ContactInfo
                icon={MapPin}
                title="Location"
                value="Delhi, India"
              />
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-10 solid-card bg-white"
            nav-menu-id="contact-form">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-zinc-700 mb-2 uppercase tracking-wide">Your Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-none text-zinc-900 focus:outline-none focus:border-orange-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-zinc-700 mb-2 uppercase tracking-wide">Email Address</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-none text-zinc-900 focus:outline-none focus:border-orange-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-zinc-700 mb-2 uppercase tracking-wide">Subject</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-none text-zinc-900 focus:outline-none focus:border-orange-500 transition-colors"
                  placeholder="Inquiry about project"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-zinc-700 mb-2 uppercase tracking-wide">Message</label>
                <textarea
                  rows="4"
                  className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-none text-zinc-900 focus:outline-none focus:border-orange-500 transition-colors"
                  placeholder="How can I help you?"
                ></textarea>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                className="w-full py-4 bg-zinc-900 text-white font-bold rounded-none shadow-sm flex items-center justify-center space-x-2 transition-colors hover:bg-zinc-800"
              >
                <span>Send Message</span>
                <Send size={18} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
