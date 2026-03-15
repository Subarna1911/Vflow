import React from 'react'
import Container from '../components/Container'

export default function Footer() {
    const date = new Date();
  return (
    <div className="w-full bg-secondary-dark text-btn text-center py-5">
        <Container>
            <p className="text-sm font-bold"> women in tech &copy; {date.getFullYear()}</p>
        </Container>
    </div>
  )
}
