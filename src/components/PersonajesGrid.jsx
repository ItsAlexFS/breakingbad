import React from 'react'
import Spinner from './Spinner'
import PersonajeItem from './PersonajeItem'

const PersonajesGrid = ({isLoading, items}) => {
  if (isLoading)
        return <Spinner />
  return (
      <section className='cards'>
          {items.map((item)=>(
              <PersonajeItem key={item.char_id} item={item} />
          ))}
      </section>
  )
}

export default PersonajesGrid