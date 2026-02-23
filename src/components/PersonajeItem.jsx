import React from 'react'

const PersonajeItem = ({ item }) => {
  return (
    <div className='card'>
      <div className='card-inner'>
        {/* FRONT */}
        <div className='card-front'>
          <img src={item.img} alt={item.name} />
        </div>

        {/* BACK */}
        <div className='card-back'>
          <h1>{item.name}</h1>
          <ul>
            <li>
              <strong>Actor:</strong> {item.portrayed}
            </li>
            {item.nickname && (
              <li>
                <strong>Apodo:</strong> {item.nickname}
              </li>
            )}
            {item.status && (
              <li>
                <strong>Estado:</strong> {item.status}
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default PersonajeItem