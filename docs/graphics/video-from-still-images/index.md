---
title: Video from Still Images
description: "Ways to turn a few still images into a short vertical video: FFmpeg, MoviePy, Remotion, hosted video APIs, and AI video generation, compared on install size, render time, price, license, transitions and music."
ms.date: 2026-12-17
---

# Video from Still Images

Turning three or four finished images into a video of a few seconds, with transitions and a music track. Five kinds of tool can do it. The Glossary gives each in its publisher's words; the Comparison table adds sizes and render times measured on one machine.

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **FFmpeg concat demuxer**<br>FFmpeg 拼接分离器 | "**Virtual concatenation script demuxer.**" | **虚拟拼接脚本分离器**（按脚本逐张读入，每张可设 `duration`）。 | [FFmpeg, n.d.-b, "3.6 concat"](https://ffmpeg.org/ffmpeg-formats.html#concat-1) |
| **FFmpeg xfade**<br>FFmpeg 交叉过渡滤镜 | "Apply **cross fade** from one input video stream to another input video stream. The cross fade is applied for **specified duration**." | 从一路输入视频流到另一路输入视频流做**交叉淡化**，在**指定时长**内完成。 | [FFmpeg, n.d.-a, "11.293 xfade"](https://ffmpeg.org/ffmpeg-filters.html#xfade) |
| **FFmpeg license**<br>FFmpeg 许可 | "FFmpeg is licensed under the **GNU Lesser General Public License (LGPL) version 2.1** or later. However, FFmpeg incorporates several optional parts and optimizations that are covered by the **GNU General Public License (GPL) version 2** or later. If those parts get used the GPL applies to all of FFmpeg." | FFmpeg 按 **LGPL 2.1** 或更高版本授权；但其中一些可选部分与优化属于 **GPL 2** 或更高版本，用到这些部分时整个 FFmpeg 都按 GPL。 | [FFmpeg, n.d.-c, "License"](https://ffmpeg.org/legal.html) |
| **MoviePy**<br>MoviePy | "MoviePy depends on the software **ffmpeg** for video reading and writing" … "it should be **automatically downloaded/installed by ImageIO** during your first use of MoviePy" | MoviePy 读写视频靠 **ffmpeg**；第一次用时会由 **ImageIO 自动下载安装**。 | [Zulko, n.d.-a, "Installation"](https://zulko.github.io/moviepy/getting_started/install.html) |
| **MoviePy concatenation**<br>MoviePy 拼接 | "Concatenation can be done very easily with the function **concatenate_videoclips()**." | 用 **concatenate_videoclips()** 就能很容易地拼接。 | [Zulko, n.d.-b, "Compositing multiple clips"](https://zulko.github.io/moviepy/user_guide/compositing.html) |
| **Remotion license**<br>Remotion 许可 | "Remotion is **completely free** to use for any **individual or small company** - no catch." "For individuals and companies of **up to 3 people**" | Remotion 对**个人或小公司完全免费**，没有附加条件；适用于**最多 3 人**的个人与公司。 | [Remotion, n.d.-c, "License & Pricing"](https://www.remotion.dev/docs/license/pricing) |
| **Remotion in Docker**<br>Remotion 的 Docker 镜像 | "Install **Chrome Headless Shell**." | 安装**无界面 Chrome**（官方 Dockerfile 以 `node:22-bookworm-slim` 起，先装 Chrome 依赖的系统库）。 | [Remotion, n.d.-a, "Dockerizing a Remotion app", step 5](https://www.remotion.dev/docs/docker) |
| **Remotion transitions**<br>Remotion 转场 | "This package provides the **&lt;TransitionSeries&gt;** component for **transitioning between two scenes** as well as timing presets." | 这个包提供 **&lt;TransitionSeries&gt;** 组件，用于**两个场景之间的转场**，并带时间预设。 | [Remotion, n.d.-d, "@remotion/transitions"](https://www.remotion.dev/docs/transitions) |
| **Shotstack**<br>Shotstack 托管接口 | "**Pay as you go costs 20¢ a minute** and suits occasional videos." "By the second, **rounded down**. A 30-second video uses half a minute." | **按量付费每分钟 20 美分**，适合偶尔出片；按秒计、**向下取整**，30 秒视频算半分钟。 | [Shotstack, n.d., "Pricing", FAQ](https://shotstack.io/pricing/) |
| **Creatomate**<br>Creatomate 托管接口 | "Free videos and images render as **small previews of up to 480 pixels**; a paid plan renders them at full size." | 免费档的视频和图片只渲染成**最大 480 像素的小预览**；付费档才出完整尺寸。 | [Creatomate, n.d., "Pricing", FAQ](https://creatomate.com/pricing) |
| **OpenAI Sora (retired)**<br>OpenAI Sora（已停） | "The Sora 2 models and Videos API were **shut down on September 24, 2026** and are no longer available. **No one-to-one replacement API** is available." | Sora 2 模型和视频接口已于 **2026 年 9 月 24 日关停**，不能再用；**没有一对一的替代接口**。 | [OpenAI, n.d., "Video generation with Sora"](https://developers.openai.com/api/docs/guides/video-generation) |
| **Gemini Omni Flash**<br>Gemini Omni Flash | "It excels at turning text prompts and reference images into **3 to 15 second videos** with native audio" … "**$0.104/s for 1080p** with upsampling" | 擅长把文字提示和参考图变成 **3 到 15 秒**带原生音频的视频；1080p（升采样）约**每秒 0.104 美元**。Veo 3.1 Preview 在 Gemini API 里已关停。 | [Google, n.d.-b, "Video generation in the Gemini API"](https://ai.google.dev/gemini-api/docs/video); [Google, n.d.-a, "Gemini Omni 1.2 Flash"](https://ai.google.dev/gemini-api/docs/pricing) |

## Comparison

One 8-second 1080x1920 video from three PNG images, two transitions and one music track. "Measured" rows were run on 2026-12-17 on a 16-thread laptop, three runs each; Docker sizes were read from `apt-get` and `du` inside `python:3.12-slim` (179 MB base).

| Way | What to install | Added to a Docker image | Time for one 8 s video | Cost | License | Transitions and music |
|---|---|---|---|---|---|---|
| FFmpeg directly | `ffmpeg` (apt) | 467 MB (measured) | 2.5 s concat only, 3.1 s with two `xfade` transitions (measured, on the host) | Free | LGPL 2.1, or GPL 2 when GPL parts such as libx264 are built in | `xfade` transitions; music mixed as a second input |
| MoviePy 2.2.1 | `pip install moviepy` (brings its own FFmpeg through imageio-ffmpeg) | 266 MB of Python packages (measured) | 56 to 64 s with two cross-fades (measured, in the container) | Free | MIT; imageio-ffmpeg BSD-2-Clause | Cross-fade effects; `with_audio` |
| Remotion | Node, npm packages, Chrome Headless Shell and its system libraries | Not measured | Not measured | Free for up to 3 people; companies from $25 a month | Remotion License | `<TransitionSeries>`; audio component |
| Shotstack | Nothing local; HTTPS API | None | Not stated | 20¢ a minute pay as you go, so about 2.7¢ for 8 s; top-ups from $10 | Service terms | Yes |
| Creatomate | Nothing local; HTTPS API | None | Not stated | Free plan only 480-pixel previews; paid from $45 a month | Service terms | Yes |
| AI video generation | Nothing local; HTTPS API | None | OpenAI Sora shut down 2026-09-24; Gemini Omni Flash time not stated | Gemini Omni Flash about $0.83 for 8 s at 1080p | Service terms | Generates new motion; cannot keep exact text from the input images |

## References

Creatomate. (n.d.). *Pricing*. Retrieved December 17, 2026, from <https://creatomate.com/pricing>

FFmpeg. (n.d.-a). *FFmpeg filters documentation*. Retrieved December 17, 2026, from <https://ffmpeg.org/ffmpeg-filters.html#xfade>

FFmpeg. (n.d.-b). *FFmpeg formats documentation*. Retrieved December 17, 2026, from <https://ffmpeg.org/ffmpeg-formats.html#concat-1>

FFmpeg. (n.d.-c). *Legal*. Retrieved December 17, 2026, from <https://ffmpeg.org/legal.html>

Google. (n.d.-a). *Gemini Developer API pricing*. Retrieved December 17, 2026, from <https://ai.google.dev/gemini-api/docs/pricing>

Google. (n.d.-b). *Video generation in the Gemini API*. Retrieved December 17, 2026, from <https://ai.google.dev/gemini-api/docs/video>

OpenAI. (n.d.). *Video generation with Sora*. Retrieved December 17, 2026, from <https://developers.openai.com/api/docs/guides/video-generation>

Remotion. (n.d.-a). *Dockerizing a Remotion app*. Retrieved December 17, 2026, from <https://www.remotion.dev/docs/docker>

Remotion. (n.d.-b). *5.0 license changes*. Retrieved December 17, 2026, from <https://www.remotion.dev/docs/license/5-0-changes>

Remotion. (n.d.-c). *License & pricing*. Retrieved December 17, 2026, from <https://www.remotion.dev/docs/license/pricing>

Remotion. (n.d.-d). *@remotion/transitions*. Retrieved December 17, 2026, from <https://www.remotion.dev/docs/transitions>

Shotstack. (n.d.). *Pricing*. Retrieved December 17, 2026, from <https://shotstack.io/pricing/>

Zulko. (n.d.-a). *Installation*. MoviePy documentation. Retrieved December 17, 2026, from <https://zulko.github.io/moviepy/getting_started/install.html>

Zulko. (n.d.-b). *Compositing multiple clips*. MoviePy documentation. Retrieved December 17, 2026, from <https://zulko.github.io/moviepy/user_guide/compositing.html>
