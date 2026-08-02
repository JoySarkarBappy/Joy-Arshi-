/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import NavBar from './components/NavBar';
import Hero from './components/Hero';
import Message from './components/Message';
import Memories from './components/Memories';
import Closing from './components/Closing';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <NavBar />
      <Hero />
      <Message />
      <Memories />
      <Closing />
      <Footer />
    </div>
  );
}
