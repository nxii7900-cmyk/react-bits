import { Box, Flex, Text, useBreakpointValue, Icon } from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import { Settings, ChevronUp } from 'lucide-react';
import Controls from './Controls';
import Preview from './Preview';
import { toaster } from '../../components/setup/toaster';

export default function VideoEditor({ toolSelector }) {
  const isMobile = useBreakpointValue({ base: true, lg: false });
  const [mobileControlsOpen, setMobileControlsOpen] = useState(false);

  const [ffmpeg, setFfmpeg] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [videoFile, setVideoFile] = useState(null);
  const [videoUrl, setVideoUrl] = useState(null);
  const [processedUrl, setProcessedUrl] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  const [options, setOptions] = useState({
    grayscale: false,
    mute: false,
    trim: {
      enabled: false,
      start: 0,
      end: 10
    },
    resize: {
      enabled: false,
      scale: 0.5
    },
    mirror: 'none' // 'none', 'horizontal', 'vertical'
  });

  const loadFFmpeg = async () => {
    const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/esm';
    const ffmpegInstance = new FFmpeg();

    ffmpegInstance.on('log', ({ message }) => {
      console.log(message);
    });

    ffmpegInstance.on('progress', ({ progress: p }) => {
      setProgress(Math.round(p * 100));
    });

    await ffmpegInstance.load({
      coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
      wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm')
    });

    setFfmpeg(ffmpegInstance);
    setLoaded(true);
  };

  useEffect(() => {
    loadFFmpeg();
  }, []);

  const handleFileUpload = (file) => {
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    if (processedUrl) URL.revokeObjectURL(processedUrl);

    setVideoFile(file);
    setVideoUrl(URL.createObjectURL(file));
    setProcessedUrl(null);
    setProgress(0);
  };

  const processVideo = async () => {
    if (!ffmpeg || !videoFile) return;

    setIsProcessing(true);
    setProgress(0);

    try {
      const inputName = 'input.mp4';
      const outputName = 'output.mp4';

      await ffmpeg.writeFile(inputName, await fetchFile(videoFile));

      let filters = [];
      if (options.grayscale) filters.push('hue=s=0');
      if (options.resize.enabled) filters.push(`scale=iw*${options.resize.scale}:ih*${options.resize.scale}`);
      if (options.mirror === 'horizontal') filters.push('hflip');
      if (options.mirror === 'vertical') filters.push('vflip');

      let args = ['-i', inputName];

      if (options.trim.enabled) {
        args.push('-ss', options.trim.start.toString());
        args.push('-to', options.trim.end.toString());
      }

      if (filters.length > 0) {
        args.push('-vf', filters.join(','));
      }

      if (options.mute) {
        args.push('-an');
      }

      args.push(outputName);

      await ffmpeg.exec(args);

      const data = await ffmpeg.readFile(outputName);
      const url = URL.createObjectURL(new Blob([data.buffer], { type: 'video/mp4' }));
      setProcessedUrl(url);

      toaster.create({
        title: 'Video processed successfully',
        type: 'success',
        duration: 3000
      });
    } catch (err) {
      console.error(err);
      toaster.create({
        title: 'Failed to process video',
        description: err.message,
        type: 'error',
        duration: 5000
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClear = () => {
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    if (processedUrl) URL.revokeObjectURL(processedUrl);
    setVideoFile(null);
    setVideoUrl(null);
    setProcessedUrl(null);
    setProgress(0);
  };

  return (
    <Flex
      h="100%"
      w="100%"
      gap={{ base: 0, lg: 4 }}
      direction={{ base: 'column', lg: 'row' }}
      position="relative"
      overflow="hidden"
    >
      <Box
        w="280px"
        flexShrink={0}
        h="100%"
        overflow="hidden"
        display={{ base: 'none', lg: 'flex' }}
        flexDirection="column"
      >
        <Controls
          loaded={loaded}
          options={options}
          setOptions={setOptions}
          onUpload={handleFileUpload}
          onProcess={processVideo}
          onClear={handleClear}
          isProcessing={isProcessing}
          progress={progress}
          hasVideo={!!videoFile}
          toolSelector={toolSelector}
        />
      </Box>

      <Box
        flex={1}
        position="relative"
        borderRadius={{ base: '12px', lg: '16px' }}
        overflow="hidden"
        border="1px solid #271E37"
        bg="#060010"
        maxWidth="1920px"
        margin="0 auto"
        width="100%"
        minH={{ base: '400px', lg: 'auto' }}
      >
        <Preview
          videoUrl={videoUrl}
          processedUrl={processedUrl}
          isProcessing={isProcessing}
          progress={progress}
        />

        <Flex
          as="button"
          display={{ base: 'flex', lg: 'none' }}
          position="absolute"
          bottom={6}
          right={4}
          align="center"
          gap={2}
          bg="#5227FF"
          px={4}
          py={2.5}
          borderRadius="12px"
          cursor="pointer"
          onClick={() => setMobileControlsOpen(true)}
          boxShadow="0 4px 20px rgba(82, 39, 255, 0.4)"
          _active={{ transform: 'scale(0.95)' }}
          transition="transform 0.1s"
          zIndex={10}
        >
          <Icon as={Settings} boxSize={4} color="#fff" />
          <Text fontSize="13px" fontWeight={600} color="#fff">
            Controls
          </Text>
        </Flex>
      </Box>

      {isMobile && (
        <>
          <Box
            position="fixed"
            top={0}
            left={0}
            right={0}
            bottom={0}
            bg="rgba(0, 0, 0, 0.6)"
            opacity={mobileControlsOpen ? 1 : 0}
            visibility={mobileControlsOpen ? 'visible' : 'hidden'}
            transition="all 0.3s"
            zIndex={999}
            onClick={() => setMobileControlsOpen(false)}
          />

          <Box
            position="fixed"
            bottom={0}
            left={0}
            right={0}
            bg="#0D0716"
            borderTop="1px solid #271E37"
            borderTopRadius="24px"
            transform={mobileControlsOpen ? 'translateY(0)' : 'translateY(100%)'}
            transition="transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
            zIndex={1000}
            maxH="85vh"
            overflow="hidden"
            display="flex"
            flexDirection="column"
          >
            <Flex justify="center" pt={3} pb={2} cursor="pointer" onClick={() => setMobileControlsOpen(false)}>
              <Box w="40px" h="4px" bg="#392e4e" borderRadius="2px" />
            </Flex>

            <Flex align="center" justify="space-between" px={4} pb={3} borderBottom="1px solid #271E37">
              <Text fontSize="16px" fontWeight={700} color="#fff">
                Controls
              </Text>
              <Flex
                as="button"
                align="center"
                justify="center"
                w={8}
                h={8}
                borderRadius="8px"
                bg="#170D27"
                cursor="pointer"
                onClick={() => setMobileControlsOpen(false)}
                _hover={{ bg: '#271E37' }}
              >
                <Icon as={ChevronUp} boxSize={5} color="#988BC7" />
              </Flex>
            </Flex>

            <Box
              flex={1}
              overflowY="auto"
              px={4}
              py={4}
              css={{
                '&::-webkit-scrollbar': { display: 'none' },
                scrollbarWidth: 'none'
              }}
            >
              <Controls
                loaded={loaded}
                options={options}
                setOptions={setOptions}
                onUpload={handleFileUpload}
                onProcess={processVideo}
                onClear={handleClear}
                isProcessing={isProcessing}
                progress={progress}
                hasVideo={!!videoFile}
                toolSelector={toolSelector}
              />
            </Box>
          </Box>
        </>
      )}
    </Flex>
  );
}
