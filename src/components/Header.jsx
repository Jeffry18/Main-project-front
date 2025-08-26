import React from 'react'
import fit from '../assets/fit.png'
import { Container, Navbar, NavbarBrand } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'


const Header = () => {

  const navigate = useNavigate()

  const logout = () => {
    sessionStorage.clear()
    navigate("/login");
  }

  return (

    <Navbar className="border rounded bg-transparent w-100  mb-5" style={{position:'fixed'}}>
      <Container>
        <Link to={'/'} style={{ textDecoration: 'none' }}>
          <Navbar.Brand style={{ color: 'white' }} className='fw-bolder'>
            <a href='/'>
              <img width={'40px'} height={'40px'} className='img-fluid me-2 ' src={fit} alt="fit" />
            </a>

            Healthify
          </Navbar.Brand>
        </Link>


        <div className='ms-auto'>
          {
            sessionStorage.getItem("token") ?
              <button onClick={logout} className='btn btn-link'>Logout <i className='fa-solid fa-right-from-bracket'></i></button>
              :
              <Link to={'/login'}><button className='btn btn-link fw-bolder'>Login <i className='fa-solid fa-right-from-bracket'></i></button></Link>
          }
        </div>

      </Container>
    </Navbar>
  )
}

export default Header