import * as React from 'react';
import {connect} from "react-redux";
import {Component} from "react";
import {Button, Icon, Modal, Popover} from "antd";
import {Logout} from "../../../logic/services/authentication.service";
import StoriesComponent from "./stories.component";
const enviroments = require("./../../../enviroment");

class PopoverComponent extends Component<any, any> {
    constructor(props: any) {
        super(props);
        this.state = {
            visiblePopover: false,
            visibleModal: false,
            stories: [],
            myUser: {
                currentPoints: 0,
            }
        }
    }

    handleVisiblePopover = (visible) =>  this.setState({ visiblePopover: visible });
    handleVisibleModal = (visible) => this.setState((prevState) => ({ ...prevState, visiblePopover: false, visibleModal: visible }));

    logout = () => {
        Logout().then((data: any) => {
            location.href = enviroments.default.baseHref + 'login';
        });
    }

    content = (
        <div>
            <span className="cursor-container" onClick={() => this.handleVisibleModal(true)}>
                <Icon style={{ fontSize: '12px' }} type="read" /> Prepare story
            </span><br/>
            <span className="cursor-container" onClick={() => this.logout()}>
                <Icon style={{ fontSize: '12px' }} type="select" /> Logout
            </span>
        </div>
    )

    title = (myUser) => (
        <div>
            <span>
                <Icon style={{ fontSize: '12px' }} type="user" /> {myUser.name}
            </span><br/>
            <span>
                <Icon style={{ fontSize: '12px' }} type="star" /> {myUser.currentPoints} points
            </span>
        </div>
    )

    componentWillReceiveProps(nextProps) {
        this.setState((prevState) => ({ ...prevState, myUser: nextProps.myUser, stories: nextProps.stories }));
    }

    render() {
        return (
            <div>
                <Popover content={this.content} title={this.title(this.state.myUser)}
                         trigger="click" placement="bottomRight"
                         visible={this.state.visiblePopover}
                         onVisibleChange={this.handleVisiblePopover}>
                    <Button type="primary" shape="circle" icon="team" className="button-wrapper" />
                </Popover>

                <Modal title={`Prepare your story!`}
                        wrapClassName="modalContainerStory"
                        centered visible={this.state.visibleModal}
                        onOk={() => this.handleVisibleModal(false)}
                        onCancel={() => this.handleVisibleModal(false)}
                        footer={[]}>
                    <StoriesComponent stories={this.state.stories} myUser={this.state.myUser}/>
                </Modal>
            </div>

        );
    }

}

export default connect((state) => ({}), {})(PopoverComponent);
