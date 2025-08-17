import React from 'react';
import { Box, Heading, Text, VStack, StackDivider, HStack, Image } from '@chakra-ui/react';

const Experience = () => {
    const experiences = [
        {
            company: 'Google',
            position: 'Cloud Engineer',
            duration: 'Dec 2024 -  Present',
            description: 'Working as a Cloud Engineer at Google, designing and implementing enterprise-scale cloud infrastructure solutions for Fortune 500 clients. Improved DORA metrics by 90% through Platform Engineering initiatives, managed API ecosystems scaling from 10s to hundreds of endpoints, and optimized cloud costs by 40% across multi-region deployments. Led architectural decisions for distributed systems serving millions of users while advising development teams on cloud-native application patterns.'
        },
        {
            company: 'The Network',
            position: 'Software Engineer',
            duration: 'Oct 2022 - Dec 2024',
            description: 'As an adept developer, I engineered RESTful APIs fostering system integration, and crafted a high-performance search bot automating tasks, reducing manual effort by 50% while handling 200K+ queries weekly. Moreover, I standardized and deployed a mission-critical web platform serving 500 users, ensuring systematic processes and seamless user experiences.'        },
        {
            company: 'ITBA IEEE Computer Society',
            position: 'Director',
            duration: 'Jan 2022 - Jan 2023',
            description: 'As a proactive leader, I orchestrated a record-breaking 3-day student hackathon, attracting over 100 participants and securing $10,000 in sponsorship revenue, while fostering partnerships with 20 tech giants to provide mentorship and networking prospects. Concurrently, I spearheaded an organization of 40+ students, achieving 100% growth, mentoring directors, curating open-source workshops, contributing to the Ethereum Foundation, and launching a 100+ attendee hackathon with over $5000 in prizes.',
        },
        {
            company: 'Servicios Computables',
            position: 'Software Engineer',
            duration: 'Sep 2020 - Feb 2022',
            description: 'Gained deep insights into the inner workings of a complex system with over 1,000 daily users. Optimized, reviewed, and rewrote over 10 functional modules in a live web app, identifying and resolving critical bugs, resulting in a 40% reduction in user complaints and an enhanced overall user experience.',
        }
        ];

    return (
        <Box mt={"2%"}>
            <VStack spacing={6} align="stretch" divider={<StackDivider borderColor="gray.200" />}>
                {experiences.map((experience, index) => {
                    const logoMap: Record<string, string | undefined> = {
                        'Google': '/images/google.png',
                        'The Network': '/images/The Network OK logo.jpeg',
                        'ITBA IEEE Computer Society': '/images/ITBA Computer Society Logo.jpeg',
                        'Servicios Computables': '/images/servicios_computables_logo.jpeg',
                    };
                    const logoUrl = logoMap[experience.company];
                    return (
                        <HStack key={index} align="start" spacing={4}>
                            {logoUrl && (
                                <Box 
                                    minW="72px" 
                                    h="72px" 
                                    display="flex" 
                                    alignItems="center" 
                                    justifyContent="center"
                                    bg="white"
                                    borderRadius="lg"
                                    p={2}
                                    boxShadow="md"
                                >
                                    <Image
                                        src={logoUrl}
                                        alt={`${experience.company} logo`}
                                        width={60}
                                        height={60}
                                        loading="lazy"
                                        decoding="async"
                                        sizes="(max-width: 480px) 60px, 60px"
                                        style={{ objectFit: 'contain', width: '60px', height: '60px' }}
                                    />
                                </Box>
                            )}
                            <Box>
                                <Heading as="h3" size="xl" mb={2}>
                                    {experience.position}
                                </Heading>
                                <Text fontWeight="bold">{experience.company}</Text>
                                <Text color="gray.300">{experience.duration}</Text>
                                <Text mt={2}>{experience.description}</Text>
                            </Box>
                        </HStack>
                    );
                })}
            </VStack>
        </Box>
    );
};

export default Experience;