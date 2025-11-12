 
import { useState } from 'react';
import './App.css';
import About from './components/About';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
 

function App() {

   const [mode,setMode] = useState('dark');    //whether dark mode is enable or not
   const [alert,setAlert] =useState(null);

   const showAlert = (message,type) =>
   {
    setAlert({
        msg:message,
        ty:type
    })
        
   }


   const toggleMode = () =>
   {
        if(mode == 'light')
        {
          setMode('dark');
          document.body.style.backgroundColor = ' #042743';
          setAlert("Dark mode hs been Enabled", "success");
        }
        else
        {
            setMode('light');
            document.body.style.backgroundColor = 'white';
            setAlert("Dark mode hs been Enabled", "success");
        }
   }

  return (
    <>
      
{/* <Navbar title="TextUtils" aboutText="About Us" /> */}
{/* <Navbar/> */}

<Navbar title="TextUtils" mode={mode} toggleMode={toggleMode} />
<Alert alert="This is Alert"/>

<div className="container my-3">
<TextForm heading="Enter the text to Analyze" mode={mode}/> 
</div>

{/* <div className="container my-3">
<About/>
</div> */}

    </>
  );
}

export default App;
