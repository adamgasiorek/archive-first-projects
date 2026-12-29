import * as React from 'react';
import {connect} from "react-redux";
import {Component} from "react";
import {Button, Modal, List, message, Icon} from "antd";
import { SetPointSuccess, SetAlreadyAskedSuccess } from "../../../logic/actions/authentication.action";
import {UpdatePoints, UpdateAlreadyAsked} from "../../../logic/services/authentication.service";

class ModalComponent extends Component<any, any> {
    constructor(props: any) {
        super(props);
        this.state = {
            visibleModal: false,
            visibleModalDetails: false,
            isHuman: false,
            currentQuestion: {
                question: null,
                answer: null
            },
            stories: {
                name: null
            },
            questions: null,
            element: null
        }
    }

    handleVisibleModal = (visible) => this.setState((prevState) => ({ ...prevState, visibleModal: visible }));
    showVisibleModalDetails = (question) => this.setState((prevState) => ({
        ...prevState,
        visibleModal: false,
        visibleModalDetails: true,
        currentQuestion: question
    }));

    hideVisibleModalDetails = () => this.setState((prevState) => ({
        ...prevState,
        visibleModal: true,
        visibleModalDetails: false
    }));

    makeDecission(decission) {
        UpdateAlreadyAsked(this.state.element.state.myUser.id, this.state.stories.id).then((data:any) => {
            UpdatePoints(this.state.element.state.myUser.id, decission === this.state.isHuman ? 1 : -1)
                .then((data2:any) => {
                    decission === this.state.isHuman ? message.success('You guess right ! :)', 1.5) :
                        message.error('You guess wrong :(', 1.5)
                    this.handleVisibleModal(false);
                    this.props.setPointSuccess(data2.currentPoints);
                    this.props.setAlreadyAskedSuccess(data.alreadyAsked);
                    this.state.element.setState((prevState) => ({
                        ...prevState,
                        myUser: {
                            ...prevState.myUser,
                            currentPoints: data2.currentPoints,
                            alreadyAsked: data.alreadyAsked
                        }
                    }))
                });
        });
    }

    componentWillReceiveProps(nextProps) {
        if(nextProps.data) {
            this.handleVisibleModal(nextProps.data.visible);
            this.setState((prevState) => {
                return ({
                    ...prevState,
                    isHuman: nextProps.data.stories.isHuman,
                    stories: nextProps.data.stories,
                    questions: nextProps.data.stories.questions,
                    element: nextProps.element
                })
            });
        }
    }

    render() {
        return (
            <div>
                <Modal wrapClassName="modalContainer"
                       title={`You speak with ${this.state.stories.name}`}
                       centered visible={this.state.visibleModal}
                       onOk={() => this.handleVisibleModal(false)}
                       onCancel={() => this.handleVisibleModal(false)}
                       footer={[
                           <Button key="reject" icon="close" type="danger" onClick={() => this.makeDecission(false)}>
                               Reject
                           </Button>,
                           <Button key="submit" icon="close" type="primary" onClick={() => this.makeDecission(true)}>
                               Approve
                           </Button>,
                       ]}>
                    <List
                        size="large"
                        bordered
                        dataSource={this.state.questions}
                        renderItem={item => (<List.Item>
                                                <div className="iconContainerCircleQuestion">
                                                    <Icon type="question-circle" />
                                                </div>
                                                <List.Item.Meta description={item.question} />
                                                <div onClick={() => this.showVisibleModalDetails(item)}>Show Answer</div>
                                            </List.Item>)}
                    />
                </Modal>

                <Modal wrapClassName="modalContainerDetails"
                       centered visible={this.state.visibleModalDetails}
                       onOk={() => this.handleVisibleModal(false)}
                       onCancel={() => this.hideVisibleModalDetails()}
                       footer={[
                           <Button key="back" icon="arrow-left" onClick={() => this.hideVisibleModalDetails()}>Back</Button>,
                       ]}>
                    {this.state.currentQuestion.answer}
                </Modal>

            </div>
        );
    }

}

const mapDispatchToProps = {
    setPointSuccess: SetPointSuccess,
    setAlreadyAskedSuccess: SetAlreadyAskedSuccess
};

export default connect(() => ({}), mapDispatchToProps)(ModalComponent);
