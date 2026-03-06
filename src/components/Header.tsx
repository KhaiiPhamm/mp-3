import styled from "styled-components";

const StyledHeader=styled.header`
    padding: 1%;
    background-color: #1f4e79;
    color: #ffffff;
    h1 {
        font-size: calc(8px + 1.5vw);
    }

    p {
        font-size: calc(4px + 0.8vw);
    }
`;

export default function Header(){
    return (
        <StyledHeader>
            <h1>Khai Duc Pham</h1>
            <p>My Online Resume</p>
        </StyledHeader>
    );
}