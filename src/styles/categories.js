import styled from "styled-components";

export const MainContainer = styled.div`
    width: 1300px;
    height: 300px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;
`

export const Categories = styled.div`
    width: 1300px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    div{
        cursor: pointer;
    }
`

export const Viewcategory = styled.div`
    width: 1300px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    span{
        cursor: pointer;
    }
`