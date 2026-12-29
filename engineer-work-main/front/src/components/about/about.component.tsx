import * as React from 'react';
import {Component} from "react";
import "../styles/login.scss";

//

class AboutComponent extends Component<any, any> {
    constructor(props:any) {
        super(props);
    }


    render() {
        return (
            <div>
                <h1>Autor Adam Gasiorek - Praca Inzynierska </h1>

                <h3>Logo stworzone dzięki: https://www.flaticon.com/free-icon/artificial-intelligence_653476</h3>
                <h3>Grafiki: https://opengameart.org/content/victims-and-villagers</h3>
            </div>
        )
    }
}


export default AboutComponent;
