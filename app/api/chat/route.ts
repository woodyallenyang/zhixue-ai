import { NextRequest, NextResponse } from "next/server";
import { buildSystemPrompt } from "@/lib/prompts";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, image, subject, history } = body;

    if ((!message || typeof message !== "string") && !image) {
      return NextResponse.json(
        { error: "消息内容或图片不能为空" },
        { status: 400 }
      );
    }

    const moonshotKey = process.env.MOONSHOT_API_KEY;
    const anthropicKey = process.env.ANTHROPIC_API_KEY;
    const hasMoonshot = moonshotKey && moonshotKey !== "your_api_key_here";
    const hasAnthropic = anthropicKey && anthropicKey !== "your_api_key_here";

    // 模拟模式：没有 API Key 时返回苏格拉底式引导回复
    if (!hasMoonshot && !hasAnthropic) {
      await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 700));
      const reply = image
        ? `我已经看到你上传的题目了！让我来帮你分析。

首先，你能先读一遍题目，告诉我这道题要求解什么？是求值、证明，还是作图？

然后，把题目中的已知条件列出来，看看有哪些数字、公式或图形信息。

你觉得这道题考查的是哪个知识点？`
        : generateMockReply(message, subject || "数学", history?.length || 0);
      return NextResponse.json({ reply });
    }

    const systemPrompt = buildSystemPrompt({
      subject: subject || "数学",
      depth: "medium",
      maxFollowUps: 5,
      giveAnswerEventually: true,
      encouragementStyle: "gentle",
    });

    let reply = "";

    if (hasMoonshot) {
      // Kimi (Moonshot) API - OpenAI 兼容格式
      let userContent: any = message || "请解答这道题目";

      if (image) {
        userContent = [
          { type: "text", text: message || "请解答这道题目" },
          { type: "image_url", image_url: { url: image } },
        ];
      }

      const messages = [
        { role: "system", content: systemPrompt },
        ...(history || []),
        { role: "user", content: userContent },
      ];

      const response = await fetch("https://api.moonshot.cn/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${moonshotKey}`,
        },
        body: JSON.stringify({
          model: "kimi-k2.6",
          messages,
          max_tokens: 1024,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error("Kimi API error:", errorData);
        return NextResponse.json(
          { error: "AI服务暂时不可用，请稍后再试" },
          { status: 502 }
        );
      }

      const data = await response.json();
      reply = data.choices?.[0]?.message?.content || "抱歉，我没有理解你的问题，能再说一遍吗？";
    } else {
      // Claude API
      const messages = [
        ...(history || []),
        { role: "user", content: message },
      ];

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": anthropicKey!,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1024,
          system: systemPrompt,
          messages,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error("Claude API error:", errorData);
        return NextResponse.json(
          { error: "AI服务暂时不可用，请稍后再试" },
          { status: 502 }
        );
      }

      const data = await response.json();
      reply = data.content?.[0]?.text || "抱歉，我没有理解你的问题，能再说一遍吗？";
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "服务器内部错误" },
      { status: 500 }
    );
  }
}

function generateMockReply(
  message: string,
  subject: string,
  turnCount: number
): string {
  const m = message.toLowerCase();

  if (subject === "数学") {
    if (m.includes("方程") || m.includes("解") || m.includes("x") || m.includes("=")) {
      if (turnCount <= 1) {
        return `好问题！我们来一步步分析这个方程。

首先，你能告诉我这是什么类型的方程吗？是一元一次方程，还是一元二次方程？

看看方程中 $x$ 的最高次数是几？`;
      }
      if (turnCount <= 3) {
        return `很好！这是一元二次方程。你还记得解一元二次方程有哪些方法吗？

我们可以用因式分解法、配方法，或者求根公式。你觉得这道题用哪种方法最方便？

提示：看看常数项和一次项系数之间有什么关系？`;
      }
      return `你已经思考了好几轮了，很棒！让我来总结一下：

对于方程 $x^2 - 5x + 6 = 0$，我们可以用因式分解：
$(x - 2)(x - 3) = 0$

所以 $x = 2$ 或 $x = 3$。

你理解了吗？要不要我出道类似的题让你练一练？`;
    }

    if (m.includes("面积") || m.includes("周长") || m.includes("圆") || m.includes("三角形") || m.includes("矩形")) {
      if (turnCount <= 1) {
        return `嗯，几何问题！你能先描述一下题目给出的图形吗？

它是什么形状？题目给了哪些已知条件（比如边长、角度、半径等）？

把已知条件列出来，我们一步一步来。`;
      }
      if (turnCount <= 3) {
        return `很好！已知条件整理得很清楚。现在，要求面积，你需要用到哪个公式？

回忆一下，这个图形的面积公式是什么？是 $S = ah$（底乘高），还是 $S = \pi r^2$（圆面积），或者是别的？

你觉得应该从哪个已知条件入手？`;
      }
      return `好的，让我直接讲解一下：

这道题的关键是先找到图形的高（或半径等缺失条件），然后代入面积公式。

计算时注意单位统一。你做对了吗？如果还有疑问，随时问我！`;
    }

    if (m.includes("导数") || m.includes("积分") || m.includes("函数") || m.includes("求导")) {
      if (turnCount <= 1) {
        return `微积分的问题！我们回到最基本的定义来思考。

你还记得导数的几何意义是什么吗？它表示的是函数图像上某一点的什么？

提示：和"斜率"有关哦。`;
      }
      if (turnCount <= 3) {
        return `对！导数就是切线的斜率。现在来看这个函数，它是什么类型的函数？

是多项式函数、指数函数、三角函数，还是复合函数？

不同类型的函数有不同的求导法则。你能判断出来吗？`;
      }
      return `让我直接说明一下求导步骤：

如果 $f(x) = x^2$，那么 $f'(x) = 2x$（使用幂函数求导法则：$(x^n)' = nx^{n-1}$）。

你验证一下这个结果对不对？用定义法：
$f'(x) = \lim_{h \\to 0} \\frac{(x+h)^2 - x^2}{h} = 2x$。

还有其他疑问吗？`;
    }

    if (m.includes("分数") || m.includes("比例") || m.includes("百分数")) {
      return `分数和比例的问题！我们这样想：

分数其实就是一个"除法"的另一种写法。比如 $\frac{1}{2}$ 就是 $1 \\div 2$。

你能把题目中的分数关系，用我们熟悉的"份数"来描述一下吗？

比如，$\\frac{3}{4}$ 可以理解为"把整体平均分成4份，取其中的3份"。题目里是谁被分成了几份？`;
    }

    if (m.includes("你好") || m.includes("在吗") || m.includes("hi") || m.includes("hello")) {
      return `你好呀！我是你的数学辅导老师，很高兴见到你！😊

今天想学什么内容呢？是方程、几何、函数，还是别的？

有问题直接问我，我会用提问的方式引导你自己找到答案哦！`;
    }

    // 通用数学引导
    return `这是个好问题！我们先不要急着找答案，一起来理清思路。

你能告诉我，这道题考查的是哪个知识点吗？是代数运算、几何证明、还是数据分析？

把题目中的已知条件和要求解的目标分别列出来，看看它们之间有什么关系。

你觉得应该从哪一步开始？`;
  }

  if (subject === "英语") {
    if (m.includes("翻译") || m.includes("mean") || m.includes("意思")) {
      return `翻译题目！我们逐句来分析。

先告诉我，这句话里有哪些单词或短语你不认识？我们可以先解决生词问题。

然后，你能试着把句子拆成"主语+谓语+宾语"的结构吗？找到句子的主干后，翻译就会容易很多。

你能先找出主语是什么吗？`;
    }
    if (m.includes("语法") || m.includes("时态") || m.includes("从句") || m.includes("介词")) {
      return `语法问题！我们先回到句子本身。

你能找出这个句子里的动词吗？动词是什么形式（原形、过去式、过去分词、现在分词）？

然后看看句子有没有时间状语（比如 yesterday, since, for 等），这些往往是判断时态的关键线索。

你觉得这里应该用什么时态？为什么？`;
    }
    return `好的，英语问题！我们可以从几个角度来分析：

1. 词汇层面：有没有不认识的单词或短语？
2. 语法层面：句子结构是什么样的？
3. 语境层面：这句话在什么场景下使用？

你觉得自己卡在哪一步了？是单词不懂，还是不知道句子结构？`;
  }

  if (subject === "语文") {
    if (m.includes("古诗") || m.includes("诗词") || m.includes("文言文")) {
      return `古诗词鉴赏！我们一步一步来品味。

首先，你能告诉我这首诗的作者和朝代吗？了解背景有助于理解诗意。

然后，我们逐句来读。第一句写了什么景象？用了哪些意象（比如月、花、山、水等）？

这些意象通常表达了什么情感？你能联想到什么？`;
    }
    if (m.includes("作文") || m.includes("写作")) {
      return `作文题！写之前，我们先来"审题"。

题目要求你写什么类型的文章？是记叙文、议论文、还是说明文？

如果是议论文，你的中心论点是什么？你能用一句话概括你想表达的观点吗？

如果是记叙文，你想写一件什么事？这件事的起因、经过、结果分别是什么？

先想清楚"写什么"，再考虑"怎么写"。你想好主题了吗？`;
    }
    return `语文问题！我们可以从"字、词、句、段、篇"几个层次来分析。

这道题考查的是哪个层次？是字词理解、句子赏析、段落作用，还是文章主旨？

找到考查点后，再想想这个知识点对应的答题思路是什么。

你能判断一下这道题属于哪种类型吗？`;
  }

  if (subject === "物理") {
    if (turnCount <= 1) {
      return `物理问题！我们回到最基本的物理原理来思考。

这道题涉及哪个物理概念？是力学、电学、光学，还是热学？

你能把题目中的物理情景描述一下吗？比如：有哪些物体？它们之间发生了什么相互作用？

把情景想清楚后，我们再找对应的公式。你觉得这里涉及到哪些物理量？`;
    }
    return `很好！现在我们已经明确了物理情景。

接下来，回忆一下与这个情景相关的物理定律或公式。是牛顿第二定律 $F=ma$？是能量守恒？还是欧姆定律 $I=\\frac{U}{R}$？

把已知量代进去，看看能不能求出未知量。你能写出第一步的公式吗？`;
  }

  if (subject === "化学") {
    return `化学问题！我们先明确考查的知识点。

这道题涉及的是化学反应、物质结构、化学计算，还是实验操作？

如果是化学方程式，你能先写出反应物和生成物吗？配平的时候，原子个数守恒是关键。

如果是计算题，我们先写出相关的公式（比如 $n = \\frac{m}{M}$，物质的量 = 质量 / 摩尔质量）。

你能先判断一下这道题属于什么类型吗？`;
  }

  if (subject === "生物") {
    return `生物问题！生物学的很多概念都需要结合图像和过程来理解。

这道题涉及的是细胞结构、遗传规律、生态系统，还是人体生理？

你能回忆起这个知识点相关的关键词吗？比如如果考光合作用，关键词就是"光反应、暗反应、叶绿体、$CO_2$、$H_2O$、葡萄糖"。

把关键词列出来，看看它们之间有什么关系。你能画一个简单的流程图或关系图吗？`;
  }

  return `这是个好问题！我们先不要急着找答案。

你能告诉我，你目前对这个问题有哪些了解？哪怕只是一点点思路也没关系。

然后，你觉得这道题的关键突破口在哪里？是哪个条件你没用到，还是哪个概念你不太确定？

我们一起一步一步来。`;
}
