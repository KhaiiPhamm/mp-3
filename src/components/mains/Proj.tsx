import {Link} from "react-router";
import styled from "styled-components";
import {useState} from "react";

const StyledOutput=styled.h3`
    color:${(props)=>props.theme==true?"red":"black"};
`;

const StyledMain=styled.main`
    width: 70%;
    padding: 1% 2%;
    min-height: 100vh;
    text-align: center;
    font-size: calc(2px + 2vw);
    @media screen and (max-width:1000px){
        width:100%;
    }
`;

const StyledComDiv=styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: flex-start;
    width: 100%;
    margin: 5% 0;
    @media screen and (max-width: 1000px){
        flex-direction: column;
    }
`;

const StyledH3=styled.h3`
    text-align: center;
    margin: 2% 0;
    font-size: calc(2px + 2vw);
    color: #1f4e79;
`;

const StyledH5=styled.h5`
    padding-left: 5%;
    text-align: left;
    margin-top: 10%;
    font-size: calc(2px + 1.3vw);
    color:#1f4e79;
`;

const StyledH6=styled.h6`
    padding-left: 5%;    
    text-align: left;
    margin-top: 1%;    
    font-size: calc(2px + 1vw);
    color: #1f4e79;
`;

const StyledDetail=styled.div`
    text-align: left;
    padding: 1%;
    margin: 2% 0;
    font-size: calc(2px + 1vw);
`;

const StyledCalc=styled.div`
    margin-top: 5%;
    text-align: center;    
`;

const StyledInput=styled.input`
    font-size: calc(2px + 1vw);
    margin: 1%;
    padding: 1%;
    width: 20%;
`;

const StyledButtonsDiv = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: center;
    margin: 1%;
    gap: 1%;
`;

const StyledButtons = styled.button`
    font-size: calc(2px + 1vw);
    padding: 1% 2%;
    width: 10%;
    background-color: #1f4e79;
    color: #ffffff;
    border: none;
    cursor: pointer;
`;

export default function Proj(){
    const [input1, setInput1] = useState("");
    const [input2, setInput2] = useState("");
    const [output, setOutput] = useState(0);

    function doAdd(){
        setOutput(Number(input1)+Number(input2));
    }

    function doSubtract(){
        setOutput(Number(input1)-Number(input2));
    }

    function doMultiply(){
        setOutput(Number(input1)*Number(input2));

    }

    function doDivide(){
        setOutput(Number(input1)/Number(input2));

    }
    function doPower(){
        let res = 1;
        for (let i = 0; i < Number(input2);i++){
            res *= Number(input1);
        }
        setOutput(res);
    }
    function doClear(){
        setInput1("");
        setInput2("");
        setOutput(0);
    }
    return(
        <StyledMain>
                    <StyledH3>Projects</StyledH3>
                    <StyledComDiv>
                        <StyledH5>Best Overall & HackBU 1st Winner - DS+X Hackathon | <strong>Boston, MA</strong></StyledH5>
                        <StyledH6><em>Oct 2025</em></StyledH6>
                        <StyledDetail>
                        <ul>
                            
                            <li>A platform that helps students discover their research style, connect with mentors, and explore real projects around BU. It is not just a tool; it is a launchpad for discovery — helping every student take the first confident step toward becoming a researcher.</li>
                            <li>Devpost Link: <Link to="https://devpost.com/software/rhettsearch" target="_blank">Devpost:Rhettsearch</Link></li>
                        </ul>
                        </StyledDetail>  
                        <StyledH5>Sargent Therapy Rewind Track Winner - BostonHacks Hackathon | <strong>Boston, MA</strong></StyledH5>
                        <StyledH6><em>Oct 2025</em></StyledH6>
                        <StyledDetail>
                        <ul>
                            <li>A tool that helps patients with Alzheimer and their families stay connected and reassured through an intuitive interface with features like voice log recording and caregiver coordination.</li>
                            <li>Devpost Link: <Link to="https://devpost.com/software/memory-lane-lkhuza" target="_blank">Devpost:Memory Lane</Link></li>
                        </ul>
                        </StyledDetail>  
                    </StyledComDiv>                    
                    <StyledCalc>
                        <h2>The Almighty Calculator</h2>
                        <label htmlFor="first">first number:</label>
                        <StyledInput
                            id={`first`}
                            value={input1}
                            placeholder={`Enter a number`}
                            onChange={(e)=>setInput1(e.target.value)}

                        />
                        <label htmlFor="second">second number:</label>
                        <StyledInput
                            id={`first`}
                            value={input2}
                            placeholder={`Enter a number`}
                            onChange={(e)=>setInput2(e.target.value)}
                        />
                        <StyledButtonsDiv>
                            <StyledButtons onClick={doAdd}>+</StyledButtons>
                            <StyledButtons onClick={doSubtract}>-</StyledButtons>
                            <StyledButtons onClick={doMultiply}>*</StyledButtons>
                            <StyledButtons onClick={doDivide}>/</StyledButtons>
                            <StyledButtons onClick={doPower}>**</StyledButtons>
                            <StyledButtons onClick={doClear}>Clear</StyledButtons>
                        </StyledButtonsDiv>
                        <StyledOutput theme={output<0?true:false}>{output}</StyledOutput>
                    </StyledCalc>
        </StyledMain>
    );
}