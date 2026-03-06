import {Link} from "react-router";
import styled from "styled-components";

const StyledFooter=styled.footer`
    text-align: center;
    background-color: #1f4e79;
    color: #ffffff;
    padding: 1%;

    a{
        color: #ffffff;
    }
    p{
        line-height: 100%;
        font-size: calc(4px + 0.8vw);
        padding: 1%;
        text-align: left;
    }
`;


export default function Footer(){
    return (
        <StyledFooter>
            <p>All Rights Reserved by Khai Duc Pham <Link to=""> Credits</Link> &#169;</p>
        </StyledFooter>
    );
}
            