// 移除没有使用的 ZhipuAI 导入
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    let reqType = '';
    let reqStyle = '';
    try {
      const body = await req.json();
      const { type, style, promptData } = body;
      reqType = type;
      reqStyle = style;

      if (!type || !style || !promptData) {
        return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
      }

    // 构建发给智谱 AI CogView 模型的 Prompt
    let promptText = '';
    
    if (type === 'hiring') {
      promptText = `设计一张精美的招聘海报。职位名称：${promptData.title}。薪资范围：${promptData.salary || '面议'}。`;
    } else {
      promptText = `设计一张精美的个人求职/名片海报。姓名：${promptData.name}。核心技能：${promptData.skills}。`;
    }

    // 加入风格要求
    if (style === 'flat') {
      promptText += `设计风格：扁平化插画风(Flat Design)，色彩鲜明，构图简洁。`;
    } else if (style === 'bold') {
      promptText += `设计风格：大胆前卫(Bold)，使用强烈的对比色，赛博朋克或波普艺术风格，极具视觉冲击力。`;
    } else {
      promptText += `设计风格：专业商务(Professional)，排版高级，适合LinkedIn等职场社交平台，风格稳重。`;
    }

    // 确保有文字提示（注意：目前大多图像模型对复杂中文排版支持有限，这里主要生成背景/主体视觉）
    promptText += `图片中无需包含太多具体文字细节，重点突出整体氛围和视觉设计感。`;

    console.log('Sending prompt to Zhipu AI (glm-image):', promptText);

    // 调用智谱最新的旗舰文生图 API
    const result = await fetch('https://open.bigmodel.cn/api/paas/v4/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.ZHIPU_API_KEY}`
      },
      body: JSON.stringify({
        model: 'glm-image', // 使用智谱最新的旗舰图像生成模型 GLM-Image
        prompt: promptText,
        size: "1088x1472"
      })
    });

    const data = await result.json();

    if (data.error) {
       console.error('Zhipu API Error:', data.error);
       throw new Error(data.error.message || 'Zhipu API returned an error');
    }

    if (data && data.data && data.data.length > 0) {
      // 成功获取到图片的 URL
      const imageUrl = data.data[0].url;
      
      return NextResponse.json({
        success: true,
        imageUrl,
        metadata: { type, style }
      });
    } else {
      throw new Error('No image returned from Zhipu API');
    }

  } catch (error: any) {
    console.error('Poster generation error:', error);
    
    // 如果没有配置API Key或者调用失败，降级返回 Mock 图片，保证演示流程不中断
    const fallbackUrl = 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMTc3M3wwfDF8c2VhcmNofDEzfHxyZXN1bWV8ZW58MHx8fHwxNzA5MDY4NTgx&ixlib=rb-4.0.3&q=80&w=1080';
    const errorMsg = error.response?.data?.error?.message || error.message || 'Unknown error';
    
    return NextResponse.json({ 
      error: errorMsg,
      success: true,
      imageUrl: fallbackUrl,
      metadata: { type: reqType, style: reqStyle, fallback: true }
    }); 
  }
}