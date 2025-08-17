import {Center, Flex, Heading, Text} from "@chakra-ui/react";
import * as React from "react";


class MiddleText extends React.Component {
    render(){
        return (
                <Flex direction={{base: 'column'}} justify="center" mx="2rem">
                    <Heading as="h1" size={{ base: '3xl', md:'4xl'}} alignItems='center' mx="auto">
                            <Center>
                                <Text align="center">Marcos</Text>
                                <Text  as="span" ml="0.6rem">Dedeu</Text>
                            </Center>

                    </Heading>
                    <Text as="span" fontSize={{base: 'lg', md:'2xl'}} align='center' mx="auto" mt="1em">
                           I'm a
                            <Text  fontWeight='bold' color='cyan.500'> Senior Software Engineer</Text> with 5 years of experience specializing in backend systems and cloud infrastructure. Currently working as a Cloud Architect at Google, I design scalable distributed systems and RESTful APIs that handle millions of requests while maintaining high performance and reliability.
                    </Text>
                </Flex>
        )

    }
}
export {MiddleText};