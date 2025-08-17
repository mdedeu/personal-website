import React from 'react';
import { Box, Flex, Heading, Text, Image, VStack } from '@chakra-ui/react';

const EducationTimeline = () => {

    const educationData = [
        {
            title: 'Master',
            institution: 'Instituto Tecnológico de Buenos Aires (ITBA)',
            degree: 'Master in Software Engineering',
            duration: '2023 - 2025',
        },
        {
            title: 'Bachelor',
            institution: 'Instituto Tecnológico de Buenos Aires (ITBA)',
            degree: 'Bachelor in Computer Science',
            duration: '2018 - 2023',
        },
        {
            title: 'Secondary School',
            institution: 'Instituto Libre de Segunda Enseñanza',
            duration: '2013 - 2017',
        }
    ];

    return (
        <Box mt={"5%"}>
            <VStack spacing={6} align="stretch">
                {educationData.map((item, index) => {
                    const logoMap: Record<string, string | undefined> = {
                        'Instituto Tecnológico de Buenos Aires (ITBA)': '/images/itba.png',
                        'Instituto Libre de Segunda Enseñanza': '/images/ilse.jpeg',
                    };
                    const logoUrl = logoMap[item.institution];
                    return (
                        <Box key={index} borderWidth={1} borderRadius="lg" p={6} borderColor="gray.600" bg="gray.800" boxShadow="lg">
                            <Flex align="start">
                                {logoUrl && (
                                    <Box 
                                        mr={6} 
                                        minW="80px" 
                                        h="80px" 
                                        display="flex" 
                                        alignItems="center" 
                                        justifyContent="center"
                                        bg="white"
                                        borderRadius="lg"
                                        p={3}
                                        boxShadow="md"
                                    >
                                        <Image 
                                            src={logoUrl} 
                                            alt={`${item.institution} logo`} 
                                            maxH="70px" 
                                            maxW="70px" 
                                            objectFit="contain"
                                        />
                                    </Box>
                                )}
                                <Box flex={1}>
                                    <Heading size="xl" mb={2} color="cyan.400">{item.title}</Heading>
                                    <Text fontSize="lg" fontWeight="semibold" mb={1}>{item.institution}</Text>
                                    {item.degree && <Text fontSize="md" color="gray.300" mb={2}>{item.degree}</Text>}
                                    <Text fontSize="sm" color="gray.400">{item.duration}</Text>
                                </Box>
                            </Flex>
                        </Box>
                    );
                })}
            </VStack>
        </Box>
    );
};

export default EducationTimeline;