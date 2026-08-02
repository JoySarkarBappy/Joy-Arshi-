/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import Message from './components/Message';
import Memories from './components/Memories';
import Closing from './components/Closing';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans">
      <NavBar onOpenModal={() => setIsModalOpen(true)} />
      <Hero />
      <Message />
      <Memories />
      <Closing onOpenModal={() => setIsModalOpen(true)} />
      <Footer />
      <QuoteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
