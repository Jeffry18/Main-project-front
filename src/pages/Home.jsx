import React from 'react'
import { Link, Links, useNavigate } from 'react-router-dom'
import healthy from '../assets/healthy.png'
import fit from '../assets/fit.png'
import Workouts from '../components/Workouts'
import { Card } from 'react-bootstrap'
import bgImg from '../assets/bgImg.jpg'
import dietImg from '../assets/dietImg.jpg'
import BMICal from '../components/BMICal'
import Diet from '../components/Diet'





const Home = () => {
    const navigate = useNavigate();

    const appoint = (e) =>{
        e.preventDefault();
        {
            sessionStorage.getItem("token")?
            navigate("/appointments")
            :
            alert('PLEASE LOGIN.....!!!')
          } 
    }

    return (
        <>
            <div style={{ minHeight: '100vh', backgroundImage: `url(${bgImg})`, backgroundSize: 'cover', backgroundRepeat: 'no-repeat', backgroundPosition: 'center', height: '750px' }} className='d-flex  align-items-center rounded shadow w-100 bg-primary'>
                <div className='container' style={{ alignContent: 'center', textAlign: 'center' }}>
                    <div className=''>

                        <h1 style={{ fontSize: '60px' }} className=''>
                            
                            Healthify Your Self
                        </h1>
                        <p className='mt-4 ' style={{ textAlign: 'center', fontSize: '30px' }}>
                            You are what you eat. The food you eat can be either the safest <br />and most powerful form of medicine, or the slowest form of poison. Tell me what you eat, and I will tell you who you are.
                        </p>
                        {
                            sessionStorage.getItem("token")?
                            <Link to={'/'} className='btn btn-dark mt-3 align-items-center' style={{ width: '300px' }}>IT BEGINS</Link>
                            :
                            <Link to={'/Login'} className='btn btn-dark mt-3 align-items-center' style={{ width: '300px' }}>START TO EXPLORE</Link>

                        }




                    </div>

                </div>

            </div>

            <div className='mt-1 align-items-center rounded shadow w-100 bg-primary h-lg-100  h-50 h-md-75 ' style={{ backgroundImage: `url(${dietImg})`, backgroundSize: 'cover', backgroundRepeat: 'no-repeat', backgroundPosition: 'center', height:'700px' }}>
                <div className='container' style={{ alignContent: 'center', textAlign: 'center' , }}>
                    <h1 className=' text-dark mt-5'>Plan Your Diet</h1>
                    
                    <div className='row text-dark mb-5'>
                        <div className='col-lg-6'>
                            <div>
                                <BMICal/>
                            </div>
                        </div>
                        <div className='col-lg-6' id='fill-form'>
                            <div>
                                <Diet/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            <div className='mt-5 text-center mb-5'>
                <h1 className='mb-5 mt-5'>Expore Our Workouts</h1>
                
                    <div className='d-flex justify-content-center'>
                        <div className='me-5 ms-5 mb-5'>
                            <Workouts />
                        </div>

                    </div>
                
                
            </div>

            <div className="d-flex justify-content-center align-items-center mt-5 flex-column">
                <h1>Our Doctors</h1>
                <div className="d-flex justify-content-evenly align-item-center mt-3 w-100">
                    <Link onClick={appoint} style={{ textDecoration: 'none' }}>
                        <Card style={{ width: '18rem' }}>

                            <Card.Body>
                                <Card.Title className='d-flex align-items-center justify-content-center flex-column'>
                                    <img width={'60px'} height={'60px'} className='rounded-circle img-fluid' src="https://static.vecteezy.com/system/resources/thumbnails/027/951/137/small/stylish-spectacles-guy-3d-avatar-character-illustrations-png.png" alt="" />Dr.Max Miller

                                </Card.Title>

                                <Card.Text>
                                    <div className='d-flex justify-content-center'>
                                        <i className='fa-solid fa-star text-warning '></i>
                                        <i className='fa-solid fa-star text-warning '></i>
                                        <i className='fa-solid fa-star text-warning '></i>
                                        <i className='fa-solid fa-star text-warning '></i>
                                        <i className='fa-solid fa-star text-warning '></i>
                                    </div>
                                    <ul>
                                        <li>Specilaized in .......</li>
                                        <li>Experience of  5 years</li>
                                        <li>Consulting Mode : Online</li>
                                    </ul>

                                </Card.Text>

                            </Card.Body>
                        </Card>
                    </Link>
                </div>
            </div>
        </>
    )
}

export default Home