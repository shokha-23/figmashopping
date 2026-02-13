import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Popover from '@mui/material/Popover';

import LanguageIcon from '@mui/icons-material/Language';
import PopupState, { bindTrigger, bindPopover } from 'material-ui-popup-state';
import { Cities, Language } from '../styles/categories';

export default function LanguagepopUp() {
    return (
        <PopupState variant="popover" popupId="demo-popup-popover">
            {(popupState) => (
                <div>
                    <Button sx={{
                        backgroundColor: '#202020'
                    }} variant="contained" {...bindTrigger(popupState)}>
                        <LanguageIcon />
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
                            <Language>
                                <label
                                    style={{
                                        display: 'flex', 
                                        flexDirection: 'column'
                                    }}> 
                                    <div><input type="radio" name="city" /> English</div> 
                                    <p style={{
                                        fontSize:'10px',
                                        color:'gray'
                                    }}>United states</p>
                                </label>
                                <label
                                    style={{
                                        display: 'flex', 
                                        flexDirection: 'column'
                                    }}> 
                                    <div><input type="radio" name="city" /> English</div> 
                                    <p style={{
                                        fontSize:'10px',
                                        color:'gray'
                                    }}>United states</p>
                                </label>
                                <label
                                    style={{
                                        display: 'flex', 
                                        flexDirection: 'column'
                                    }}> 
                                    <div><input type="radio" name="city" /> Russian</div> 
                                    <p style={{
                                        fontSize:'10px',
                                        color:'gray'
                                    }}>Russian Federation</p>
                                </label>
                                <label
                                    style={{
                                        display: 'flex', 
                                        flexDirection: 'column'
                                    }}> 
                                    <div><input type="radio" name="city" /> English</div> 
                                    <p style={{
                                        fontSize:'10px',
                                        color:'gray'
                                    }}>United Kingdom</p>
                                </label>
                            </Language>
                        </Typography>
                    </Popover>
                </div>
            )}
        </PopupState>
    );
}

