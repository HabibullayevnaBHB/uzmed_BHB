// import React from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import { LanguageProvider } from './context/LanguageContext';
// import { AuthProvider } from './context/AuthContext';
// import { Header } from './components/layout/Header';
// import { Footer } from './components/layout/Footer';
// import { HomePage } from './pages/HomePage';
// import { PlaceholderPage } from './pages/PlaceholderPage';
// import { LoginPage } from './pages/LoginPage';
// import { RegisterPage } from './pages/RegisterPage';
// import { AboutPage } from './pages/AboutPage';
// import { ServicesPage } from './pages/ServicesPage';
// import { NewsPage } from './pages/NewsPage';
// import { DashboardPage } from './pages/DashboardPage';
// import { DoctorPanel } from './pages/DoctorPanel';
// import { AdminPanel } from './pages/AdminPanel';
// import { LabReferencePage } from './pages/LabReferencePage';
// import { ContactPage } from './pages/ContactPage';
// import { OneIdCallbackPage } from './pages/OneIdCallbackPage';
// function Layout({ children }: {children: React.ReactNode;}) {
//   return (
//     <div className="flex flex-col min-h-screen">
//       <Header />
//       <div className="flex-1">{children}</div>
//       <Footer />
//     </div>);

// }
// export function App() {
//   return (
//     <BrowserRouter>
//       <LanguageProvider>
//         <AuthProvider>
//           <Routes>
//             <Route
//               path="/"
//               element={
//               <Layout>
//                   <HomePage />
//                 </Layout>
//               } />

//             <Route
//               path="/about"
//               element={
//               <Layout>
//                   <AboutPage />
//                 </Layout>
//               } />

//             <Route
//               path="/services"
//               element={
//               <Layout>
//                   <ServicesPage />
//                 </Layout>
//               } />

//             <Route
//               path="/news"
//               element={
//               <Layout>
//                   <NewsPage />
//                 </Layout>
//               } />

//             <Route
//               path="/login"
//               element={
//               <Layout>
//                   <LoginPage />
//                 </Layout>
//               } />

//             <Route
//               path="/register"
//               element={
//               <Layout>
//                   <RegisterPage />
//                 </Layout>
//               } />

//             <Route
//               path="/auth/oneid/callback"
//               element={
//               <Layout>
//                   <OneIdCallbackPage />
//                 </Layout>
//               } />

//             <Route
//               path="/dashboard"
//               element={
//               <Layout>
//                   <DashboardPage />
//                 </Layout>
//               } />

//             <Route
//               path="/doctor"
//               element={
//               <Layout>
//                   <DoctorPanel />
//                 </Layout>
//               } />

//             <Route
//               path="/admin"
//               element={
//               <Layout>
//                   <AdminPanel />
//                 </Layout>
//               } />

//             <Route
//               path="/lab-reference"
//               element={
//               <Layout>
//                   <LabReferencePage />
//                 </Layout>
//               } />

//             <Route
//               path="/contact"
//               element={
//               <Layout>
//                   <ContactPage />
//                 </Layout>
//               } />

//             <Route
//               path="*"
//               element={
//               <Layout>
//                   <PlaceholderPage titleKey="common.error" />
//                 </Layout>
//               } />

//           </Routes>
//         </AuthProvider>
//       </LanguageProvider>
//     </BrowserRouter>);

// }





// import React, { useState } from 'react';
// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import { LanguageProvider } from './context/LanguageContext';
// import { AuthProvider, useAuth } from './context/AuthContext';
// import { Header } from './components/layout/Header';
// import { Footer } from './components/layout/Footer';
// import { HomePage } from './pages/HomePage';
// import { PlaceholderPage } from './pages/PlaceholderPage';
// import { LoginPage } from './pages/LoginPage';
// import { RegisterPage } from './pages/RegisterPage';
// import { AboutPage } from './pages/AboutPage';
// import { ServicesPage } from './pages/ServicesPage';
// import { NewsPage } from './pages/NewsPage';
// import { DashboardPage } from './pages/DashboardPage';
// import { DoctorPanel } from './pages/DoctorPanel';
// import { AdminPanel } from './pages/AdminPanel';
// import { LabReferencePage } from './pages/LabReferencePage';
// import { ContactPage } from './pages/ContactPage';
// import { OneIdCallbackPage } from './pages/OneIdCallbackPage';
// import { LandingPage } from './pages/LandingPage'; // LandingPage import qilindi

// function Layout({ children }: { children: React.ReactNode }) {
//   return (
//     <div className="flex flex-col min-h-screen">
//       <Header />
//       <div className="flex-1">{children}</div>
//       <Footer />
//     </div>
//   );
// }

// // Protected route komponent
// function ProtectedRoute({ children }: { children: React.ReactNode }) {
//   const { isAuthenticated } = useAuth();
//   return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
// }

// export function App() {
//   const [showLanding, setShowLanding] = useState(true);

//   return (
//     <BrowserRouter>
//       <LanguageProvider>
//         <AuthProvider>
//           {/* Layout har doim mavjud */}
//           <Layout>
//             {/* LandingPage shartli ko‘rinadi */}
//             {showLanding && <LandingPage onClose={() => setShowLanding(false)} />}

//             {/* Boshqa sahifalar faqat LandingPage yopilgandan keyin */}
//             {!showLanding && (
//               <Routes>
//                 <Route
//                   path="/"
//                   element={
//                     <Layout>
//                       <HomePage />
//                     </Layout>
//                   }
//                 />

//                 <Route
//                   path="/about"
//                   element={
//                     <Layout>
//                       <AboutPage />
//                     </Layout>
//                   }
//                 />

//                 <Route
//                   path="/services"
//                   element={
//                     <Layout>
//                       <ServicesPage />
//                     </Layout>
//                   }
//                 />

//                 <Route
//                   path="/news"
//                   element={
//                     <Layout>
//                       <NewsPage />
//                     </Layout>
//                   }
//                 />

//                 <Route
//                   path="/login"
//                   element={
//                     <Layout>
//                       <LoginPage />
//                     </Layout>
//                   }
//                 />

//                 <Route
//                   path="/register"
//                   element={
//                     <Layout>
//                       <RegisterPage />
//                     </Layout>
//                   }
//                 />

//                 <Route
//                   path="/auth/oneid/callback"
//                   element={
//                     <Layout>
//                       <OneIdCallbackPage />
//                     </Layout>
//                   }
//                 />

//                 <Route
//                   path="/dashboard"
//                   element={
//                     <ProtectedRoute>
//                       <Layout>
//                         <DashboardPage />
//                       </Layout>
//                     </ProtectedRoute>
//                   }
//                 />

//                 <Route
//                   path="/doctor"
//                   element={
//                     <ProtectedRoute>
//                       <Layout>
//                         <DoctorPanel />
//                       </Layout>
//                     </ProtectedRoute>
//                   }
//                 />

//                 <Route
//                   path="/admin"
//                   element={
//                     <ProtectedRoute>
//                       <Layout>
//                         <AdminPanel />
//                       </Layout>
//                     </ProtectedRoute>
//                   }
//                 />

//                 <Route
//                   path="/lab-reference"
//                   element={
//                     <Layout>
//                       <LabReferencePage />
//                     </Layout>
//                   }
//                 />

//                 <Route
//                   path="/contact"
//                   element={
//                     <Layout>
//                       <ContactPage />
//                     </Layout>
//                   }
//                 />

//                 <Route
//                   path="*"
//                   element={
//                     <Layout>
//                       <PlaceholderPage titleKey="common.error" />
//                     </Layout>
//                   }
//                 />
//               </Routes>
//             )}
//           </Layout>
//         </AuthProvider>
//       </LanguageProvider>
//     </BrowserRouter>
//   );
// }




import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { PlaceholderPage } from './pages/PlaceholderPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { NewsPage } from './pages/NewsPage';
import { DashboardPage } from './pages/DashboardPage';
import { DoctorPanel } from './pages/DoctorPanel';
import { AdminPanel } from './pages/AdminPanel';
import { LabReferencePage } from './pages/LabReferencePage';
import { ContactPage } from './pages/ContactPage';
import { OneIdCallbackPage } from './pages/OneIdCallbackPage';
import { LandingPage } from './pages/LandingPage';
import CheckoutPage from './pages/CheckoutPage'

// Layout komponenti: header/footer shartli
function Layout({ children, hideHeaderFooter }: { children: React.ReactNode; hideHeaderFooter?: boolean }) {
  const { user } = useAuth();
  const showHeaderFooter = !hideHeaderFooter && !!user; // Header faqat user bor bo'lsa
  return (
    <div className="flex flex-col min-h-screen">
      {showHeaderFooter && <Header />}
      <div className="flex-1">{children}</div>
      {showHeaderFooter && <Footer />}
    </div>
  );
}

// Protected route komponent
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

// Asosiy App
export function App() {
  const [showLanding, setShowLanding] = useState(true);

  return (
    <BrowserRouter>
      <LanguageProvider>
        <AuthProvider>
          {showLanding ? (
            // LandingPage da header/footer yo'q
            <LandingPage onClose={() => setShowLanding(false)} />
          ) : (
            // Boshqa sahifalar
            <Routes>
              <Route path="/" element={<Layout><HomePage /></Layout>} />
              <Route path="/about" element={<Layout><AboutPage /></Layout>} />
              <Route path="/services" element={<Layout><ServicesPage /></Layout>} />
              <Route path="/checkout" element={<Layout><CheckoutPage /></Layout>} />
              <Route path="/news" element={<Layout><NewsPage /></Layout>} />
              <Route path="/login" element={<Layout hideHeaderFooter><LoginPage /></Layout>} />
              <Route path="/register" element={<Layout hideHeaderFooter><RegisterPage /></Layout>} />
              <Route path="/auth/oneid/callback" element={<Layout hideHeaderFooter><OneIdCallbackPage /></Layout>} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Layout><DashboardPage /></Layout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/doctor"
                element={
                  <ProtectedRoute>
                    <Layout><DoctorPanel /></Layout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <Layout><AdminPanel /></Layout>
                  </ProtectedRoute>
                }
              />
              <Route path="/lab-reference" element={<Layout><LabReferencePage /></Layout>} />
              <Route path="/contact" element={<Layout><ContactPage /></Layout>} />
              <Route path="*" element={<Layout><PlaceholderPage titleKey="common.error" /></Layout>} />
            </Routes>
          )}
        </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}