import * as React from 'react';
import {connect} from "react-redux";
import {
    Form, Icon, Input, Button, message, Table,
} from 'antd';
import {NewQuestion, RemoveQuestion} from "../../../logic/services/authentication.service";

const FormItem = Form.Item;

class StoriesComponent extends React.Component<any, any> {
    constructor(props: any) {
        super(props);
        this.state = {
            questions: [],
            myUser: null
        }
    }

    componentDidMount() {
        this.props.form.validateFields();

        this.setState((prevState) => {
            let data = this.props.stories.find(b => b.id == this.props.myUser.id);
            if(data === undefined) {
                data = {};
            }
            return ({
                ...prevState,
                questions: data.questions,
                myUser: this.props.myUser
            })
        });
    }

    remove = (k) => {
        RemoveQuestion(this.state.myUser.id, k._id).then((data: any) => {
            this.setState((prevState) => {
                return ({
                    ...prevState,
                    questions: data.questions
                })
            });
        });
    }

    componentWillReceiveProps(nextProps) {
        if(nextProps.myUser) {
            this.setState((prevState) => {
                let data = nextProps.stories.find(b => b.id == nextProps.myUser.id);
                if(data === undefined) {
                    data = {};
                }
                return ({
                    ...prevState,
                    questions: data.questions,
                    myUser: nextProps.myUser
                })
            });
        }
    }

    handleSubmit = (e) => {
        e.preventDefault();
        this.props.form.validateFields((err, values) => {
            if (!err) {
                if(values.question === undefined && values.answer === undefined) {
                    message.error('Empty inputs', 1.5)
                } else {
                    NewQuestion(this.state.myUser.id, values).then((data: any) => {
                        this.props.form.resetFields();
                        this.setState((prevState) => {
                            return ({
                                ...prevState,
                                questions: data.questions
                            })
                        });
                    });
                }
            }
        });
    }

    columns = [
        { title: 'Question', dataIndex: 'question', key: 'question' },
        { title: 'Answer', dataIndex: 'answer', key: 'answer' },
        {
            title: 'Action', dataIndex: '', key: 'x', render: (text, record) => <Icon
                className="dynamic-delete-button"
                type="minus-circle-o"
                onClick={() => this.remove(record)}
            />,
        },
    ];


    render() {
        const { getFieldDecorator } = this.props.form;

        return (
            <div>
                <Table
                    columns={this.columns}
                    dataSource={this.state.questions}
                    rowKey="_id"
                />

                <Form layout="inline" onSubmit={this.handleSubmit} autoComplete="off">
                    <FormItem>
                        {getFieldDecorator('question')(
                            <Input prefix={<Icon type="user" style={{ color: 'rgba(0,0,0,.25)' }} />} placeholder="Question" />
                        )}
                    </FormItem>
                    <FormItem>
                        {getFieldDecorator('answer')(
                            <Input prefix={<Icon type="lock" style={{ color: 'rgba(0,0,0,.25)' }} />} placeholder="Answer" />
                        )}
                    </FormItem>
                    <FormItem>
                        <Button type="primary" htmlType="submit" >
                            Add
                        </Button>
                    </FormItem>
                </Form>
            </div>
        );
    }
}

const mapDispatchToProps = {

};

const WrappedHorizontalLoginForm = Form.create()(StoriesComponent);
export default connect(() => ({}), mapDispatchToProps)(WrappedHorizontalLoginForm);
