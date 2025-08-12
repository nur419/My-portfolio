import React from 'react'
import { Typewriter } from 'react-simple-typewriter'

const MyComponent = () => {

  return (    
    <div>
       <div className='App'>
      <h1 style={{ paddingTop: '2rem', margin: 'auto 0', fontWeight: 'normal' }}>
         {/* <span style={{ color: 'red', fontWeight: 'bold' }}> */}
          <span className='bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent font-bold'>
          {/* Style will be inherited from the parent element */}
          <Typewriter
            words={['NURNOBI SARKAR', 'NURNOBI SARKAR', 'NURNOBI SARKAR', 'NURNOBI SARKAR!']}
            loop={10}
            cursor
            cursorStyle='_'
            typeSpeed={80}
            deleteSpeed={80}
            delaySpeed={1000}
            // onLoopDone={handleDone}
            // onType={handleType}
          />
        </span>
      </h1>
    </div>
    </div>
  )
}

export default MyComponent
