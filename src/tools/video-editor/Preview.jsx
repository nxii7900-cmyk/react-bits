import { Box, Flex, Text, Progress, VStack, Grid, Icon } from '@chakra-ui/react';
import { Download } from 'lucide-react';

export default function Preview({ videoUrl, processedUrl, isProcessing, progress }) {
  if (!videoUrl && !isProcessing) {
    return (
      <Flex w="100%" h="100%" align="center" justify="center" direction="column" p={10}>
        <Box
          w="100%"
          h="100%"
          maxW="600px"
          border="2px dashed #271E37"
          borderRadius="20px"
          display="flex"
          alignItems="center"
          justifyContent="center"
          flexDirection="column"
          color="#988BC7"
        >
          <Text fontSize="lg" fontWeight="600" mb={2}>No video uploaded</Text>
          <Text fontSize="sm">Upload a video clip to start editing</Text>
        </Box>
      </Flex>
    );
  }

  return (
    <VStack w="100%" h="100%" p={6} spacing={6} overflowY="auto">
      {isProcessing && (
        <VStack w="100%" spacing={4} bg="#170D27" p={8} borderRadius="16px" border="1px solid #5227FF44">
          <Text color="#fff" fontWeight="bold">Processing your video...</Text>
          <Progress.Root w="100%" value={progress} colorScheme="purple">
            <Progress.Track bg="#271E37" h="12px" borderRadius="full">
              <Progress.Range bg="#5227FF" borderRadius="full" />
            </Progress.Track>
          </Progress.Root>
          <Text color="#B19EEF" fontSize="sm">{progress}% Complete</Text>
        </VStack>
      )}

      <Grid templateColumns={{ base: '1fr', lg: processedUrl ? '1fr 1fr' : '1fr' }} gap={6} w="100%">
        {videoUrl && (
          <VStack align="stretch" spacing={2}>
            <Text color="#988BC7" fontSize="xs" fontWeight="bold" textTransform="uppercase">Original</Text>
            <Box borderRadius="12px" overflow="hidden" border="1px solid #271E37" bg="#000">
              <video src={videoUrl} controls style={{ width: '100%', maxHeight: '60vh' }} />
            </Box>
          </VStack>
        )}

        {processedUrl && (
          <VStack align="stretch" spacing={2}>
            <Text color="#5227FF" fontSize="xs" fontWeight="bold" textTransform="uppercase">Processed</Text>
            <Box borderRadius="12px" overflow="hidden" border="1px solid #5227FF" bg="#000" position="relative">
              <video src={processedUrl} controls style={{ width: '100%', maxHeight: '60vh' }} />
              <Flex
                as="button"
                position="absolute"
                top={4}
                right={4}
                bg="#5227FF"
                color="#fff"
                px={3}
                py={1.5}
                borderRadius="6px"
                fontSize="xs"
                fontWeight="600"
                align="center"
                gap={1.5}
                _hover={{ bg: '#6B44FF' }}
                onClick={() => {
                  const a = document.createElement('a');
                  a.href = processedUrl;
                  a.download = 'edited-video.mp4';
                  a.click();
                }}
              >
                <Icon as={Download} boxSize={3.5} />
                Download
              </Flex>
            </Box>
          </VStack>
        )}
      </Grid>
    </VStack>
  );
}
