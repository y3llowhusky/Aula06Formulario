import { Text } from 'react-native';

export default ({nAluno, eAluno}) => {
    return (
        <>
            <Text>Nome Aluno: {nAluno}</Text>
            <Text>E-mail Aluno: {eAluno}</Text>
        </>
    )
}