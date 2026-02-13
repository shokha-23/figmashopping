import styled from "styled-components";

export const MainContainer = styled.div`
    width: 100%;
    height: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 20px 20px;
    gap: 20px;
    img{
    max-width: 100%;
    height: auto;
    display: block;
    }
`

export const Categories = styled.div`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    div{
        cursor: pointer;
    }
`

export const Viewcategory = styled.div`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    span{
        cursor: pointer;
    }
`

export const Cities = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    label{
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid gray;
        border-radius: 10px;
        width: 300px;
        height: 60px;
    }
`


export const Language = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    label{
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid gray;
        border-radius: 10px;
        width: 200px;
        height: 60px;
    }
`

export const Currencyy = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    label{
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid gray;
        border-radius: 10px;
        width: 70px;
        height: 25px;
    }
`