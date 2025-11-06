import { useState } from 'react'
import one from './imgs/one.png'
import two from './imgs/two.png'
import tree from './imgs/tree.png'
import four from './imgs/four.png'
import five from './imgs/five.png'
import './App.css'

function App() {
  return (
    <div className="text-white font-sans w-full" style={{ height: '4009px', backgroundColor: '#181818' }}>
     
      <header className="border-b border-gray-800 w-full" style={{ backgroundColor: '#181818' }}>
        <div className="px-6">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-12">
              <img src={one} alt="Logo" className="h-6" />
              <nav className="hidden md:flex space-x-8">
                <a href="#" className="text-white text-sm hover:text-gray-300">Product</a>
                <a href="#" className="text-white text-sm hover:text-gray-300">Developers</a>
                <a href="#" className="text-white text-sm hover:text-gray-300">Beta</a>
                <a href="#" className="text-white text-sm hover:text-gray-300">Pricing</a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <button className="hidden md:block text-white text-sm hover:text-gray-300">
                Start your project
              </button>
              <button className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700">
                Sign in
              </button>
            </div>
          </div>
        </div>
      </header>

   
      <section className="py-20 w-full" style={{ backgroundColor: '#181818' }}>
        <div className="px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-white mb-4">Storage</h1>
              <h2 className="text-3xl text-gray-300 mb-4">Store and serve</h2>
              <h2 className="text-3xl text-gray-300 mb-8">any type of digital content</h2>
              <p className="text-xl text-gray-300 mb-8">
                An open source Object store service with unlimited scalability, for any file type.
                <br /><br />
                With custom policies and permissions that are familiar and easy to implement.
              </p>
              <button className="bg-green-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-green-700 mb-12">
                Start a project
              </button>

         
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-3">Interoperable</h3>
                  <p className="text-gray-300 text-sm">
                    Integrates well with the rest of Supabase ecosystem, including Auth and Postgres.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-3">Lightning fast</h3>
                  <p className="text-gray-300 text-sm">
                    Thin API server layer that leverages Postgres' permissions and performance.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-3">Dependable</h3>
                  <p className="text-gray-300 text-sm">
                    Enterprise-level scalability and durability.
                  </p>
                </div>
              </div>
            </div>
           
            <div className="flex justify-center">
              <img src={two} alt="Storage Dashboard" className="rounded-lg w-full max-w-2xl h-auto" />
            </div>
          </div>
        </div>
      </section>

 
      <section className="py-20 w-full" style={{ backgroundColor: '#181818' }}>
        <div className="px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
           
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Sleek dashboard for managing your media</h2>
              <p className="text-lg text-gray-300 mb-8">
                A complete Object Explorer so that any of your team can use.
                <br /><br />
                Drag and drop uploading, moving objects, and multiple object selection. As easy as working on your desktop.
              </p>
              
         
              <div className="mb-8">
                <img src={tree} alt="Dashboard Preview" className="rounded-lg w-full h-auto" />
              </div>
            </div>

      
            <div className="space-y-8">
              <div className="border-t border-gray-700 pt-8">
                <div className="grid md:grid-cols-5 gap-4 mb-8">
                  <div className="text-gray-300">File previews</div>
                  <div className="text-gray-300">Column view</div>
                  <div className="text-gray-300">List view</div>
                  <div className="text-gray-300">Multi select actions</div>
                  <div className="text-gray-300">Path navigator</div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white mb-4">File previews</h3>
                <p className="text-gray-300">
                  Preview any media type, including video and audio.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-white mb-4">Tools to use management</h4>
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 border border-gray-400 rounded"></div>
                  <span className="text-white">Design</span>
                </div>
              </div>

              <div className="px-6">
                <h2 className="text-3xl font-bold text-white mb-12 text-center">Check out our example app</h2>
                <div className="bg-gray-800 rounded-lg p-8 max-w-2xl mx-auto">
                  <h3 className="text-2xl font-semibold text-white mb-4">Profile management example</h3>
                  <ul className="text-gray-300 mb-6 space-y-2">
                    <li>• Update a user account with public profile information, enabling uploading a profile image.</li>
                    <li>• Created by employee</li>
                  </ul>
                  <div className="border-t border-gray-700 pt-6">
                    <h4 className="text-lg font-semibold text-white mb-4">Profile to user management</h4>
                    <h5 className="font-medium text-white mb-2">Display</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

   
      <section className="py-20 w-full" style={{ backgroundColor: '#181818' }}>
        <div className="px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-8">Simple and convenient APIs</h2>
              <p className="text-lg text-gray-300 mb-12">
               Built from the ground-up for interoperable authentication.
                <br />
                Fast and easy to implement using our powerful library clients. Asset optimization and image transformation coming soon!
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 border border-gray-400 rounded"></div>
                  <span className="text-white">Public access to a bucket</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 border border-gray-400 rounded"></div>
                  <span className="text-white">Public access to a folder</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 border border-gray-400 rounded"></div>
                  <span className="text-white">Authenticated access to a bucket</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Allow public CRUD access to a bucket</h3>
              <p className="text-gray-300 mb-6">
                This will allow any user access to the bucket named 'avatars'
              </p>
            
              <div className="bg-gray-800 rounded-lg p-6">
                <img src={four} alt="Profile Example" className="rounded-lg w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>

     
      <section className="py-20 w-full" style={{ backgroundColor: '#181818' }}>
        <div className="px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-8">Integrates natively with Supabase Auth</h2>
              <p className="text-lg text-gray-300 mb-12">
                Using Postgres Row Level Security to create Object access rules.
                <br />
                Storage Authorization is built around Postgres so that you can use any combination of SQL, Postgres functions, and even your own metadata to write policies.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 border border-gray-400 rounded"></div>
                  <span className="text-white">Public access to a bucket</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 border border-gray-400 rounded"></div>
                  <span className="text-white">Public access to a folder</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 border border-gray-400 rounded"></div>
                  <span className="text-white">Authenticated access to a bucket</span>
                </div>
              </div>

              <div className="bg-gray-800 rounded-lg p-6">
                <div className="text-green-400 font-mono text-sm space-y-1">
                  <div>create policy "Public Access"</div>
                  <div>on storage.objects for all</div>
                  <div>using (bucket_id = 'avatars');</div>
                </div>
                <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded text-sm">Copy</button>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Allow public CRUD access to a bucket</h3>
              <p className="text-gray-300 mb-6">
                This will allow any user access to the bucket named 'avatars'
              </p>
            
              <div className="bg-gray-800 rounded-lg p-6">
                <img src={five} alt="Profile Example" className="rounded-lg w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>

    
      <section className="py-20 w-full" style={{ backgroundColor: '#181818' }}>
  <div className="px-6 text-center">
    <h2 className="text-3xl font-bold text-white mb-6">Build in a weekend, scale to millions</h2>
    <button 
      className="text-white px-8 py-3 rounded-lg font-medium"
      style={{ backgroundColor: '#24B47E' }}
    >
      Start your project
    </button>
  </div>
</section>

   
      <footer className="py-12 border-t border-gray-800 w-full" style={{ backgroundColor: '#181818' }}>
        <div className="px-6">
          <div className="grid md:grid-cols-5 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-4 text-white">supabase</h3>
              <div className="text-gray-400 space-y-2 text-sm">
                <div>Product</div>
                <div>Resources</div>
                <div>Developers</div>
                <div>Company</div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Database</h3>
              <div className="text-gray-400 space-y-2 text-sm">
                <div>Support</div>
                <div>Documentation</div>
                <div>Blog</div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Administration</h3>
              <div className="text-gray-400 space-y-2 text-sm">
                <div>Case Studies</div>
                <div>API Reference</div>
                <div>Open Source</div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Storage</h3>
              <div className="text-gray-400 space-y-2 text-sm">
                <div>System Status</div>
                <div>Guides</div>
                <div>Humanist:</div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-white">Functions</h3>
              <div className="text-gray-400 space-y-2 text-sm">
                <div>Terms of service</div>
                <div></div>
                <div>Lawyers.txt</div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400 text-sm">
            <div className="mb-2">Coming soon</div>
            <div className="mb-4">Pricing</div>
            <div>© Supabase Inc.</div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App