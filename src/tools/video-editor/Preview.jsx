import { Box, Flex, Text, Progress, VStack, Grid, Icon, HStack } from '@chakra-ui/react';
import { Download, Film, CheckCircle2 } from 'lucide-react';

export default function Preview({ videoUrl, processedUrl, isProcessing, progress }) {
  if (!videoUrl && !isProcessing) {
    return (
      <Flex w="100%" h="100%" align="center" justify="center" direction="column" p={10}>
        <Box
          w="100%"
          h="100%"
          maxW="500px"
          border="2px dashed #271E37"
          borderRadius="24px"
          display="flex"
          alignItems="center"
          justifyContent="center"
          flexDirection="column"
          color="#988BC7"
          bg="rgba(13, 7, 22, 0.4)"
          textAlign="center"
          p={8}
        >
          <Icon as={Film} boxSize={12} mb={4} opacity={0.3} />
          <Text fontSize="xl" fontWeight="700" color="#fff" mb={2}>Ready to Edit</Text>
          <Text fontSize="sm" color="#988BC7">
            Upload a video clip from the sidebar to start applying magic edits.
          </Text>
        </Box>
      </Flex>
    );
  }

  return (
    <VStack w="100%" h="100%" p={6} spacing={8} overflowY="auto" align="stretch">
      {isProcessing && (
        <Box bg="#170D27" p={8} borderRadius="20px" border="1px solid #5227FF" boxShadow="0 0 30px rgba(82, 39, 255, 0.2)">
          <VStack w="100%" spacing={4}>
            <Flex justify="space-between" w="100%" align="center">
              <Text color="#fff" fontWeight="bold" fontSize="lg">Editing your clip...</Text>
              <Text color="#5227FF" fontWeight="bold" fontFamily="mono">{progress}%</Text>
            </Flex>
            <Progress.Root w="100%" value={progress} colorScheme="purple">
              <Progress.Track bg="#271E37" h="10px" borderRadius="full">
                <Progress.Range bg="#5227FF" borderRadius="full" transition="width 0.3s ease-out" />
              </Progress.Track>
            </Progress.Root>
            <Text color="#988BC7" fontSize="xs">FFmpeg is processing your request client-side</Text>
          </VStack>
        </Box>
      )}

      <Grid templateColumns={{ base: '1fr', xl: processedUrl ? '1fr 1fr' : '1fr' }} gap={8} w="100%">
        {videoUrl && (
          <VStack align="stretch" spacing={3}>
            <HStack>
              <Box w="8px" h="8px" borderRadius="full" bg="#988BC7" />
              <Text color="#988BC7" fontSize="xs" fontWeight="bold" textTransform="uppercase" letterSpacing="1px">Original Clip</Text>
            </HStack>
            <Box borderRadius="20px" overflow="hidden" border="1px solid #271E37" bg="#000" boxShadow="0 10px 30px rgba(0,0,0,0.5)">
              <video src={videoUrl} controls style={{ width: '100%', maxHeight: '65vh', display: 'block' }} />
            </Box>
          </VStack>
        )}

        {processedUrl && (
          <VStack align="stretch" spacing={3}>
            <HStack justify="space-between">
              <HStack>
                <Box w="8px" h="8px" borderRadius="full" bg="#5227FF" />
                <Text color="#fff" fontSize="xs" fontWeight="bold" textTransform="uppercase" letterSpacing="1px">Edited Result</Text>
              </HStack>
              <HStack color="#00C853" spacing={1}>
                <Icon as={CheckCircle2} size={14} />
                <Text fontSize="xs" fontWeight="bold">Ready</Text>
              </HStack>
            </HStack>
            <Box borderRadius="20px" overflow="hidden" border="2px solid #5227FF" bg="#000" position="relative" boxShadow="0 10px 40px rgba(82, 39, 255, 0.2)">
              <video src={processedUrl} controls style={{ width: '100%', maxHeight: '65vh', display: 'block' }} />
              <Flex
                as="button"
                position="absolute"
                bottom={6}
                right={6}
                bg="#5227FF"
                color="#fff"
                px={5}
                py={2.5}
                borderRadius="12px"
                fontSize="sm"
                fontWeight="700"
                align="center"
                gap={2}
                boxShadow="0 4px 15px rgba(0,0,0,0.4)"
                _hover={{ bg: '#6B44FF', transform: 'scale(1.05)' }}
                _active={{ transform: 'scale(0.95)' }}
                transition="all 0.2s"
                onClick={() => {
                  const a = document.createElement('a');
                  a.href = processedUrl;
                  a.download = 'edited-video.mp4';
                  a.click();
                }}
              >
                <Icon as={Download} boxSize={4} />
                Download Video
              </Flex>
            </Box>
          </VStack>
        )}
      </Grid>
    </VStack>
  );
}
