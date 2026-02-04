import { useState } from 'react'
import soccerBall from '../assets/soccer-ball.jpg'
import './Profile.css'

function Profile() {
  const [count, setCount] = useState(0)

  return (
    <section className="profile">
      <img className="profile__logo" src={soccerBall} alt="Soccer ball" />
      <h1 className="profile__title">Student Profile</h1>
      <p className="profile__intro">
        This custom component mirrors App.jsx structure and uses local styling.
      </p>
      <div className="profile__counter">
        <span className="profile__count">Clicks: {count}</span>
        <button
          className="profile__button"
          type="button"
          onClick={() => setCount((prev) => prev + 1)}
        >
          Count up
        </button>
      </div>
    </section>
  )
}

export default Profile
