import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Popover from '@mui/material/Popover';
import NearMeIcon from '@mui/icons-material/NearMe';
import PopupState, { bindTrigger, bindPopover } from 'material-ui-popup-state';
import SearchIcon from '@mui/icons-material/Search';
import { Cities } from '../styles/categories';

export default function PopoverPopupState() {
    return (
        <PopupState variant="popover" popupId="demo-popup-popover">
            {(popupState) => (
                <div>
                    <Button
                        sx={{
                            width: '30px',
                            height: '30px',
                            backgroundColor: '#202020'
                        }} variant="contained" {...bindTrigger(popupState)}>
                        Location<NearMeIcon />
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
                        <Typography sx={{ p: 1 }}>
                            <div
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap:'10px'
                                }}>
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        borderBottom:'0.5px solid gray',
                                    }}>
                                    <SearchIcon/><input
                                        style={{
                                            fontSize:'20px',
                                            height: '60px',
                                            border: 'none',
                                            outline: 'none',
                                        }}
                                        type="text" />
                                </div>
                                <Cities>
                                    <label><input type="radio" name="city" /> New York</label>
                                    <label><input type="radio" name="city" /> Amsterdam</label>
                                    <label><input type="radio" name="city" /> Chortoq</label>
                                    <label><input type="radio" name="city" /> Seoul</label>
                                </Cities>
                            </div>
                        </Typography>
                    </Popover>
                </div>
            )}
        </PopupState>
    );
}
