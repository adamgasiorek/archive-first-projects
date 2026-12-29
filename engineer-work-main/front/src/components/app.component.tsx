import * as React from 'react';
import { BrowserRouter, Route, Switch } from 'react-router-dom';
import Home from './home/home.component';
import Login from './login/login.component';
import Register from './register/register.component';
import About from './about/about.component';
import {AuthenticatedSuccess} from "../logic/actions/authentication.action";
import {connect} from "react-redux";
import {Component} from "react";
import "./styles/app.scss";
import "./styles/system.scss";
import 'antd/dist/antd.less';
import {getLoggedUser} from "../logic/services/authentication.service";
const enviroments = require("./../enviroment");

class App extends Component<any> {
    state = {
        redirect: false,
        redirectTo: null
    }

    componentDidMount() {
        getLoggedUser().then((data: any) => {
            this.props.AuthenticatedSuccess(data);

            if(window.location.pathname !== enviroments.default.baseHref + 'about') {
                if(data.token !== "" && window.location.pathname !== enviroments.default.baseHref) {
                    location.href = enviroments.default.baseHref
                } else if(data.token === "" && window.location.pathname !== enviroments.default.baseHref + 'login') {
                    location.href = enviroments.default.baseHref + 'login';
                }
            }
        });
    }


    render() {
        return (
            <div className="container">
                <BrowserRouter basename={enviroments.default.baseHref}>
                    <Switch>
                        <Route exact path="/" component={Home} />
                        <Route path="/login" component={Login} />
                        <Route path="/register" component={Register} />
                        <Route path="/about" component={About} />
                    </Switch>
                </BrowserRouter>
            </div>
        );
    }

}


const mapStateToProps = (state) => ({});

const mapDispatchToProps = {
    AuthenticatedSuccess: AuthenticatedSuccess
};

export default connect(mapStateToProps, mapDispatchToProps)(App);
