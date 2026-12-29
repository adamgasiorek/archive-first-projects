import * as React from 'react';
import {Component} from "react";
import {Register} from "../../logic/services/authentication.service";
import {LoginSuccess} from "../../logic/actions/authentication.action";
import {connect} from "react-redux";
import {Button, Col, Divider, Form, Icon, Input, message, Row} from "antd";
import { Link } from 'react-router-dom';
import "../styles/login.scss";

const FormItem = Form.Item;

class RegisterComponent extends Component<any, any> {
    constructor(props:any) {
        super(props);
    }

    handleSubmit = (e) => {
        e.preventDefault();
        this.props.form.validateFields((err, values) => {
            if (!err) {
                Register(values).then((data:any) => {
                    message.success(data.message, 1.5);
                }).catch((err) => {
                    message.error(err.body.msg, 1.5);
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
                            <Divider><Icon type="user" /> Register</Divider>
                            <FormItem>
                                {getFieldDecorator('name', {
                                    rules: [{ required: true, message: 'Please input your username!' }],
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
                                <Button type="primary" htmlType="submit" className="login-form-button">
                                    Register
                                </Button>
                                Or <Link to="/login">login now!</Link>
                            </FormItem>
                        </Form>
                    </Col>
                </Row>
            </div>
        )
    }
}

const mapStateToProps = (state) => ({
});

const mapDispatchToProps = {
    loginSuccess: LoginSuccess
};

const RegisterForm = Form.create()(RegisterComponent);
export default connect(mapStateToProps, mapDispatchToProps)(RegisterForm);
