import React from 'react';
import {imageDb} from './Config';
import { useState } from 'react';

function Firebase() {  
    const [img, setImg] = useState('');  
    return(
        <div className="App">
            <input type="file" onChange={(e) => setImg(e.target.files[0])} />
            {/* Your JSX code here */}
        </div>
    );
}

export default Firebase;