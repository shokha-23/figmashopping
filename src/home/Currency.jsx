import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Popover from '@mui/material/Popover';


import PaidIcon from '@mui/icons-material/Paid';
import PopupState, { bindTrigger, bindPopover } from 'material-ui-popup-state';
import { Cities, Currencyy, Language } from '../styles/categories';

export default function Currency() {
    return (
        <PopupState variant="popover" popupId="demo-popup-popover">
            {(popupState) => (
                <div>
                    <Button sx={{
                        backgroundColor: '#202020'
                    }} variant="contained" {...bindTrigger(popupState)}>
                        <PaidIcon />
                    </Button>
                    <Popover
                        {...bindPopover(popupState)}
                        anchorOrigin={{
                            vertical: 'bottom',
                            horizontal: 'center',
                        }}
                        transformOrigin={{
                            vertical: 'top',
                            horizontal: 'center',
                        }}
                    >
                        <Typography sx={{ p: 2 }}>
                            <Currencyy>
                                <label><input type="radio" name="city" /> USD</label>
                                <label><input type="radio" name="city" /> KRW</label>
                                <label><input type="radio" name="city" /> UZS</label>
                            </Currencyy>
                        </Typography>
                    </Popover>
                </div>
            )}
        </PopupState>
    );
}
