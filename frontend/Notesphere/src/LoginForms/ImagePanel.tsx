import React from 'react'

const ImagePanel = () => {
  return (
    <div className="relative flex-1 bg-surface">
              <img 
                src="./notebook-photo.jpg"
                alt="Login Notebook Photo"
                className="absolute inset-0 h-full w-full object-cover z-0"
              />
              <div className="absolute inset-0 bg-black/85"></div>
              <div className="relative z-10 flex h-full w-full items-center justify-center">
                <h2 className="text-5xl font-edu-nsw-act-cursive ">Notesphere</h2>
              </div>

     </div>
  )
}

export default ImagePanel