import './App.css';
import AutoPopup from './Components/AutoPopup';
import CartPopup from './Components/CartPopup';
import ConfirmPopup from './Components/ConfirmPopup';
import DraggablePopup from './Components/DraggablePopup';
import ExitPopup from './Components/ExitPopup';
import ImagePopup from './Components/ImagePopup';
import LoginPopup from './Components/LoginPopup';
import OfferPopup from './Components/offeropup';
import Popup from './Components/Popup';
import SmartPopup from './Components/SmartPopup';
import SurveyPopup from './Components/SurveyPopup';
import ToastPopup from './Components/ToastPopup';
import VideoPopup from './Components/VideoPopup';
import WhatsappPopup from './Components/WhatsappPopup';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import Footer from './Components/Footer';

function App() {


  return (
    <><div className='img'>
  <img src='https://t3.ftcdn.net/jpg/04/67/96/14/360_F_467961418_UnS1ZAwAqbvVVMKExxqUNi0MUFTEJI83.jpg'  alt="Popup background" />

  <div className="content">
    <h1>Welcome To Pop Up</h1>

    <span>
  More Website Follow <br/><br/>
  <a className='link' href="https://github.com/vaishnavi-khumbhar" target="_blank" rel="noopener noreferrer">
    <FontAwesomeIcon icon={faGithub} /> vaishnavi-kumbhar
  </a>
</span>
  </div>
</div>


<Popup />
<OfferPopup />
<ImagePopup />
<VideoPopup />
<ToastPopup />
<ExitPopup />
<AutoPopup />
<LoginPopup />
<CartPopup />
<WhatsappPopup />
<ConfirmPopup />
<SurveyPopup />
<DraggablePopup />
<SmartPopup />

<Footer />
    </>
  );
}

export default App;