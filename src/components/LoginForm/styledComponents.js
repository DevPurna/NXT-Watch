import styled from 'styled-components'

export const LoginFormContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #f8f8f8;
`

export const FormContainer = styled.form`
  display: flex;
  height: 350px;
  width: 450px;
  align-items: center;
  flex-direction: column;
  background-color: white;
  justify-content: space-between;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
`

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  font-family: 'Roboto';
  color: #64748b;
  width: 90%;
`

export const InputLabel = styled.label`
  font-weight: 500;
  font-family: 'Roboto';
  font-size: 12px;
  margin-bottom: 5px;
`

export const InputField = styled.input`
  height: 30px;
  border-radius: 4px;
  margin-top: 6px;
  border: 1px solid #64748b;
  padding-left: 10px;
`

export const ShowPasswordContainer = styled.div`
  display: flex;
  margin-bottom: 10px;
  align-self: start;
  margin-left: 16px;
`

export const Checkbox = styled.input`
  margin-right: 10px;
  cursor: pointer;
`

export const ErrorMessage = styled.p`
  color: red;
  font-size: 14px;
  margin-top: 5px;
  display: flex;
  align-self: start;
  margin-left: 16px;
`

export const LoginButton = styled.button`
  background-color: #4f46e5;
  color: #ffffff;
  padding: 10px;
  border-radius: 10px;
  width: 90%;
  border: none;
  cursor: pointer;
`

export const WebsiteImage = styled.img`
  width: 200px;
  margin: 0 auto 30px auto;
  display: block;
`
