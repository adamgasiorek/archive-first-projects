import * as React from 'react';
import {Login} from "../../logic/services/authentication.service";
import {LoginSuccess} from "../../logic/actions/authentication.action";
import {connect} from "react-redux";
import {Button, Checkbox, Col, Form, Icon, Input, Row, Divider, message} from "antd";
import "../styles/login.scss";
import { Link } from 'react-router-dom';
import {getUser} from "../../logic/reducers/index.reducer";
const enviroments = require("./../../enviroment");

const FormItem = Form.Item;


class LoginComponent extends React.Component<any, any> {
    constructor(props:any) {
        super(props);
    }

    handleSubmit = (e) => {
        e.preventDefault();
        this.props.form.validateFields((err, values) => {
            if (!err) {
                Login(values).then((data) => {
                    this.props.loginSuccess(data);
                    location.href = enviroments.default.baseHref;
                }).catch((err) => {
                    message.error(err.body.message, 1.5)
                });
            }
        });
    }


    render() {
        const { getFieldDecorator } = this.props.form;
        return (
            <div className="center-container-wrapper">
                <div className="logo-image"></div>
                <Row className="center-container">
                    <Col className="login-container" span={8} offset={9}>
                        <Form onSubmit={this.handleSubmit} className="login-form">
                            <Divider><Icon type="user" /> Login</Divider>
                            <FormItem>
                                {getFieldDecorator('name', {
                                    rules: [{ required: true, message: 'Please input your name!' }],
                                })(
                                    <Input prefix={<Icon type="user" style={{ color: 'rgba(0,0,0,.25)' }} />} placeholder="Username" />
                                )}
                            </FormItem>
                            <FormItem>
                                {getFieldDecorator('password', {
                                    rules: [{ required: true, message: 'Please input your Password!' }],
                                })(
                                    <Input prefix={<Icon type="lock" style={{ color: 'rgba(0,0,0,.25)' }} />} type="password" placeholder="Password" />
                                )}
                            </FormItem>
                            <FormItem>
                                {getFieldDecorator('remember', {
                                    valuePropName: 'checked',
                                    initialValue: true,
                                })(
                                    <Checkbox>Remember me</Checkbox>
                                )}
                                <Button type="primary" htmlType="submit" className="login-form-button">
                                    Log in
                                </Button>
                                Or <Link to="/register">register now!</Link>
                                <span style={{"float": "right"}}><Link to="/about">About project</Link></span>
                            </FormItem>
                        </Form>
                    </Col>
                </Row>
            </div>

        )
    }
}

const mapStateToProps = (state) => ({
    currentUser: getUser(state)
});

const mapDispatchToProps = {
    loginSuccess: LoginSuccess
};

const LoginForm = Form.create()(LoginComponent);
export default connect(mapStateToProps, mapDispatchToProps)(LoginForm);
