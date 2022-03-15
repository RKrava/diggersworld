import './Exchange.css';
import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button, InputGroup, FormControl } from "react-bootstrap";
import axios from 'axios'

export default function Exchange(props) {
    const feePercentUrl = `https://testnet.wax.eosdetroit.io/v1/chain/get_table_rows`;

    let [feePercent, setFeePercent] = React.useState(0);

    let updateFeePercent = function() {
        axios.post(feePercentUrl, 
            {
                "json" : true,
                "code": "gametestdig1",
                "table": "congig",
                "scope": "gametestdig1",
                "index_position": "1",
                "key_type": "",
                "encode_type": "",
                "lower_bound": "gametestdig1",
                "upper_bound": "gametestdig1",
                "limit": 1,
                "reverse": false,
                "show_payer": false
            }
        ).then((response) => {
            setFeePercent(response.data.rows[0].fee);
            console.log(response.data.rows[0].fee);
        });
    };

    React.useEffect(() => {
        updateFeePercent();
      }, []);

    return (
        <div className={props.active ? "modal-wrapper active" : "modal-wrapper"} onClick={() => props.setActive(false)}>
            <div className={props.active ? "modal-container active" : "modal-container"} onClick={e => e.stopPropagation()}>
                <div className='exchange-header'>
                    <p>Exchange</p>
                    <p className='echange-fee-percent'>Percent: {feePercent}</p>
                </div>
                <div className='exchange-form-container'>
                    <div className='tokens-form'>
                        <InputGroup className="mb-3">
                            <InputGroup.Text className='exchange-form-token-text'>Sulfur</InputGroup.Text>
                            <FormControl type="number" aria-label="Sulfur amount" />
                            <InputGroup.Text className='exchange-form-token-text'>Avalible: {}</InputGroup.Text>
                        </InputGroup>

                        <InputGroup className="mb-3">
                            <InputGroup.Text className='exchange-form-token-text'>Iron</InputGroup.Text>
                            <FormControl type="number" aria-label="Iron amount" />
                        </InputGroup>

                        <InputGroup className="mb-3">
                            <InputGroup.Text className='exchange-form-token-text'>Oil</InputGroup.Text>
                            <FormControl type="number" aria-label="Oil amount" />
                        </InputGroup>
                    </div>
                    <div className='exchange-buttons-container'>
                        <Button className='exchange-button' variant="primary">Deposit</Button>
                        <Button className='exchange-button' variant="primary">Withdraw</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}