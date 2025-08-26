import React, { useState } from 'react'
import { Card, Modal } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { OverlayTrigger, Tooltip } from 'react-bootstrap';
import upper from '../assets/upper.jpg'
import lower from '../assets/lower.jpg'
import abs from '../assets/abs.webp'
import cardio from '../assets/cardio.jpeg'
import dips from '../assets/Dips.gif'
import pushup from '../assets/pushup.mp4'
import chinup from '../assets/chinup.mp4'
import Dpushup from '../assets/D-pushup.mp4'
import Wpushup from '../assets/W-pushup.mp4'
import pullups from '../assets/pullups.mp4'
import pushup2 from '../assets/pushup2.mp4'



const Workouts = () => {


  const [showUpper, setShowUpper] = useState(false);
  const [showLower, setShowLower] = useState(false);
  const [showAbs, setShowAbs] = useState(false);
  const [showCardio, setShowCardio] = useState(false);

  return (
    <div className="d-flex   mt-3 mb-5">
      <Link to={'/workout'} style={{ textDecoration: 'none' }}>
        <Card onClick={() => setShowUpper(true)} className='btn shadow' style={{ width: '18rem', backgroundImage: `url(${upper})`, backgroundSize: 'cover', border: 'none' }}>

          <Card.Body>
            <Card.Title className=''>
              UPPER BODY <br />WORKOUTS

            </Card.Title>

            <Card.Text className='mt-4'>


              <p>Shoulder & Back <br />
                Chest <br />
                Arms</p>


            </Card.Text>

          </Card.Body>
        </Card>
        <Modal size='lg' centered show={showUpper} onHide={() => setShowUpper(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Upper Body Workouts</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="d-flex flex-wrap justify-content-between gap-3">

              {/* Workout Video Card 1 - Push-Up */}
              <OverlayTrigger
                placement="bottom"
                overlay={<Tooltip id="tip-pushup">Keep your body in a straight line and core tight.</Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Push-Up</Card.Title>
                    <video
                      src={pushup}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

              {/* Workout Video Card 2 - Wide Push-Up */}
              <OverlayTrigger
                placement="bottom"
                overlay={<Tooltip id="tip-widepushup">Focus on chest activation and don’t lock your elbows.</Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Wide Push-Up</Card.Title>
                    <video
                      src={Wpushup}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

              {/* Workout Video Card 3 - Archer Push-Up */}
              <OverlayTrigger
                placement="bottom"
                overlay={<Tooltip id="tip-archer">Shift weight side to side and maintain control.
              </Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Archer Push-Up</Card.Title>
                    <video
                      src={pushup2}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

              {/* Workout Video Card 4 - Diamond Push-Up */}
              <OverlayTrigger
                placement="top"
                overlay={<Tooltip id="tip-diamond">Place hands close together to target triceps effectively.</Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Diamond Push-Up</Card.Title>
                    <video
                      src={Dpushup}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

              {/* Workout Video Card 5 - Pull-Up */}
              <OverlayTrigger
                placement="top"
                overlay={<Tooltip id="tip-pullup">Engage your lats and avoid swinging your body.</Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Pull-Up</Card.Title>
                    <video
                      src={pullups}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

              {/* Workout Video Card 6 - Chin-Up */}
              <OverlayTrigger
                placement="top"
                overlay={<Tooltip id="tip-chinup">Focus on biceps and control your descent.</Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Chin-Up</Card.Title>
                    <video
                      src={chinup}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

            </div>
          </Modal.Body>

        </Modal>
      </Link>
      <Link to={'/workout'} className='ms-5' style={{ textDecoration: 'none' }}>
        <Card onClick={() => setShowLower(true)} className='btn shadow' style={{ width: '18rem', backgroundImage: `url(${lower})`, backgroundSize: 'cover', border: 'none' }}>

          <Card.Body>
            <Card.Title className=''>
              LOWER BODY <br />WORKOUTS

            </Card.Title>

            <Card.Text className='mt-4'>


              <p>Hips<br />
                Thighs <br />
                Calves</p>


            </Card.Text>

          </Card.Body>
        </Card>
        <Modal show={showLower} onHide={() => setShowLower(false)} centered size="lg">
        <Modal.Header closeButton>
            <Modal.Title>Upper Body Workouts</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="d-flex flex-wrap justify-content-between gap-3">

              {/* Workout Video Card 1 - Push-Up */}
              <OverlayTrigger
                placement="bottom"
                overlay={<Tooltip id="tip-pushup">Keep your body in a straight line and core tight.</Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Push-Up</Card.Title>
                    <video
                      src={pushup}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

              {/* Workout Video Card 2 - Wide Push-Up */}
              <OverlayTrigger
                placement="bottom"
                overlay={<Tooltip id="tip-widepushup">Focus on chest activation and don’t lock your elbows.</Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Wide Push-Up</Card.Title>
                    <video
                      src={Wpushup}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

              {/* Workout Video Card 3 - Archer Push-Up */}
              <OverlayTrigger
                placement="bottom"
                overlay={<Tooltip id="tip-archer">Shift weight side to side and maintain control.
              </Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Archer Push-Up</Card.Title>
                    <video
                      src={pushup2}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

              {/* Workout Video Card 4 - Diamond Push-Up */}
              <OverlayTrigger
                placement="top"
                overlay={<Tooltip id="tip-diamond">Place hands close together to target triceps effectively.</Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Diamond Push-Up</Card.Title>
                    <video
                      src={Dpushup}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

              {/* Workout Video Card 5 - Pull-Up */}
              <OverlayTrigger
                placement="top"
                overlay={<Tooltip id="tip-pullup">Engage your lats and avoid swinging your body.</Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Pull-Up</Card.Title>
                    <video
                      src={pullups}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

              {/* Workout Video Card 6 - Chin-Up */}
              <OverlayTrigger
                placement="top"
                overlay={<Tooltip id="tip-chinup">Focus on biceps and control your descent.</Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Chin-Up</Card.Title>
                    <video
                      src={chinup}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

            </div>
          </Modal.Body>
        </Modal>
      </Link>
      <Link to={'/workout'} className='ms-5' style={{ textDecoration: 'none' }}>
        <Card onClick={() => setShowAbs(true)} className='btn shadow' style={{ width: '18rem', backgroundImage: `url(${abs})`, backgroundSize: 'cover', border: 'none' }}>

          <Card.Body>
            <Card.Title className=''>
              ABS <br />WORKOUTS

            </Card.Title>

            <Card.Text className='mt-4'>


              <p>Abdominis<br />
                Obliques <br />
                Fat Cut</p>


            </Card.Text>

          </Card.Body>
        </Card>
        <Modal show={showAbs} onHide={() => setShowAbs(false)} centered size="lg">
        <Modal.Header closeButton>
            <Modal.Title>Upper Body Workouts</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="d-flex flex-wrap justify-content-between gap-3">

              {/* Workout Video Card 1 - Push-Up */}
              <OverlayTrigger
                placement="bottom"
                overlay={<Tooltip id="tip-pushup">Keep your body in a straight line and core tight.</Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Push-Up</Card.Title>
                    <video
                      src={pushup}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

              {/* Workout Video Card 2 - Wide Push-Up */}
              <OverlayTrigger
                placement="bottom"
                overlay={<Tooltip id="tip-widepushup">Focus on chest activation and don’t lock your elbows.</Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Wide Push-Up</Card.Title>
                    <video
                      src={Wpushup}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

              {/* Workout Video Card 3 - Archer Push-Up */}
              <OverlayTrigger
                placement="bottom"
                overlay={<Tooltip id="tip-archer">Shift weight side to side and maintain control.
              </Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Archer Push-Up</Card.Title>
                    <video
                      src={pushup2}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

              {/* Workout Video Card 4 - Diamond Push-Up */}
              <OverlayTrigger
                placement="top"
                overlay={<Tooltip id="tip-diamond">Place hands close together to target triceps effectively.</Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Diamond Push-Up</Card.Title>
                    <video
                      src={Dpushup}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

              {/* Workout Video Card 5 - Pull-Up */}
              <OverlayTrigger
                placement="top"
                overlay={<Tooltip id="tip-pullup">Engage your lats and avoid swinging your body.</Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Pull-Up</Card.Title>
                    <video
                      src={pullups}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

              {/* Workout Video Card 6 - Chin-Up */}
              <OverlayTrigger
                placement="top"
                overlay={<Tooltip id="tip-chinup">Focus on biceps and control your descent.</Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Chin-Up</Card.Title>
                    <video
                      src={chinup}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

            </div>
          </Modal.Body>
        </Modal>
      </Link>
      <Link to={'/workout'} className='ms-5' style={{ textDecoration: 'none' }}>
        <Card onClick={() => setShowCardio(true)} className='btn shadow' style={{ width: '18rem', backgroundImage: `url(${cardio})`, backgroundSize: 'cover', border: 'none' }}>

          <Card.Body>
            <Card.Title className=''>
              CARDIO <br />WORKOUTS

            </Card.Title>

            <Card.Text className='mt-4'>


              <p>Standing<br />
                Moving <br />
                Equipment-Based</p>


            </Card.Text>

          </Card.Body>
        </Card>
        <Modal show={showCardio} onHide={() => setShowCardio(false)} centered size="lg">
        <Modal.Header closeButton>
            <Modal.Title>Upper Body Workouts</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="d-flex flex-wrap justify-content-between gap-3">

              {/* Workout Video Card 1 - Push-Up */}
              <OverlayTrigger
                placement="bottom"
                overlay={<Tooltip id="tip-pushup">Keep your body in a straight line and core tight.</Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Push-Up</Card.Title>
                    <video
                      src={pushup}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

              {/* Workout Video Card 2 - Wide Push-Up */}
              <OverlayTrigger
                placement="bottom"
                overlay={<Tooltip id="tip-widepushup">Focus on chest activation and don’t lock your elbows.</Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Wide Push-Up</Card.Title>
                    <video
                      src={Wpushup}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

              {/* Workout Video Card 3 - Archer Push-Up */}
              <OverlayTrigger
                placement="bottom"
                overlay={<Tooltip id="tip-archer">Shift weight side to side and maintain control.
              </Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Archer Push-Up</Card.Title>
                    <video
                      src={pushup2}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

              {/* Workout Video Card 4 - Diamond Push-Up */}
              <OverlayTrigger
                placement="top"
                overlay={<Tooltip id="tip-diamond">Place hands close together to target triceps effectively.</Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Diamond Push-Up</Card.Title>
                    <video
                      src={Dpushup}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

              {/* Workout Video Card 5 - Pull-Up */}
              <OverlayTrigger
                placement="top"
                overlay={<Tooltip id="tip-pullup">Engage your lats and avoid swinging your body.</Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Pull-Up</Card.Title>
                    <video
                      src={pullups}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

              {/* Workout Video Card 6 - Chin-Up */}
              <OverlayTrigger
                placement="top"
                overlay={<Tooltip id="tip-chinup">Focus on biceps and control your descent.</Tooltip>}
              >
                <Card style={{ width: '15rem', cursor: 'pointer' }}>
                  <Card.Body>
                    <Card.Title>Chin-Up</Card.Title>
                    <video
                      src={chinup}
                      width="100%"
                      height="200"
                      autoPlay
                      loop
                      muted
                      controls={false}
                      style={{ borderRadius: '10px' }}
                    />
                  </Card.Body>
                </Card>
              </OverlayTrigger>

            </div>
          </Modal.Body>
        </Modal>
      </Link>
    </div>

  )
}

export default Workouts