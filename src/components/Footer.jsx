import React from 'react'
import { Link } from 'react-router-dom'
import fit from '../assets/fit.png';


const Footer = () => {
    return (
        <div className='d-flex flex-column align-items-center justify-content-center mt-5 shadow h-50 h-md-75 h-lg-100' style={{ width: '100%',  }}>
            <div style={{ height: '300px' }} className='mt-5 container w-100'>
                <div className='d-flex justify-content-between'>
                    {/* intro */}
                    <div style={{ width: '400px' }}>
                        <h5 style={{fontSize:'30px'}}><a href='/'><img width={'30px'} height={'30px'} className='img-fluid me-2' src={fit} alt="fit" /></a>
                            Healthify</h5>
                        <p className='mt-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores quae non aliquam. Incidunt deleniti enim exercitationem.</p>
                        <p>Code licensed MIT, docs CC BY 3.0.</p>
                        <p>Currently v5.3.3.</p>
                    </div>
                    {/* links */}
                    <div className='d-flex flex-column'>
                        <h5>Links</h5>
                        <Link to={'/'} style={{ textDecoration: 'none', color: 'white' }}> Home Page</Link>
                        <Link to={'/login'} style={{ textDecoration: 'none', color: 'white' }}> Login Page</Link>
                        <Link to={'/register'} style={{ textDecoration: 'none', color: 'white' }}> Register Page</Link>
                        

                    </div>
                    {/* Management */}
                    <div className='d-flex flex-column'>
                        <h5>Management</h5>
                        <Link to={'/workout'} style={{ textDecoration: 'none', color: 'white' }}> Workout Page</Link>
                        <Link to={'/workout'} style={{ textDecoration: 'none', color: 'white' }}> Diet Page</Link>
                        <Link to={'/appointments'} style={{ textDecoration: 'none', color: 'white' }}> Appointment Page</Link>
                    </div>
                    {/* contact */}
                    <div className='d-flex flex-column'>
                        <h5>Contacts</h5>
                        <div className=''>
                            <p>Email : <a className='text-decoration-none' style={{color: 'white'}} href='https://mail.google.com/mail/u/0/#sent?compose=new' target='_blank'>dietmanage@gmail.com</a></p>
                            <p>Phone Number : <span style={{color: 'white'}}>9037456237</span></p>

                        </div>
                        <div className='d-flex justify-content-between mt-3'>
                            <a href="https://x.com/?lang=en&mx=2" target='_blank' style={{ textDecoration: 'none', color: 'white' }}><i class="fa-brands fa-twitter"></i></a>
                            <a href="https://www.instagram.com/" target='_blank' style={{ textDecoration: 'none', color: 'white' }}><i class="fa-brands fa-instagram"></i></a>
                            <a href="https://www.facebook.com/" target='_blank' style={{ textDecoration: 'none', color: 'white' }}><i class="fa-brands fa-facebook"></i></a>
                            <a href="https://www.freeconferencecallhd.com/dialer" target='_blank' style={{ textDecoration: 'none', color: 'white' }}><i class="fa-solid fa-phone"></i></a>
                        </div>
                    </div>
                </div>
                <p className='text-center mt-3'>Copyright &copy; May 2024 Batch , Project Fair. Built with React.</p>
            </div>
        </div>
    )
}

export default Footer