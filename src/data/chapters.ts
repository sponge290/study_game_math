import { Chapter } from '../types';

export const chapters: Chapter[] = [
  {
    id: 'chapter-1',
    title: '第一节 多元数量值函数积分的概念与性质',
    sections: [
      {
        id: 'sec-1-1',
        title: '1.1 物体质量的计算',
        subsections: [
          { id: 'subsec-1-1-1', title: '平面薄片的质量', content: '通过分割、近似、求和、取极限的方法计算平面薄片的质量' },
          { id: 'subsec-1-1-2', title: '空间物体的质量', content: '推广到三维空间物体的质量计算' }
        ]
      },
      {
        id: 'sec-1-2',
        title: '1.2 多元数量值函数积分的概念',
        subsections: [
          { id: 'subsec-1-2-1', title: '积分的定义', content: '设Ω是一个可度量的几何形体，f是定义在Ω上的有界函数...' },
          { id: 'subsec-1-2-2', title: '积分的几何意义', content: '二重积分表示曲顶柱体的体积' }
        ]
      },
      {
        id: 'sec-1-3',
        title: '1.3 积分存在的条件和性质',
        subsections: [
          { id: 'subsec-1-3-1', title: '可积条件', content: '函数在有界闭区域上连续则可积' },
          { id: 'subsec-1-3-2', title: '积分的性质', content: '线性性质、区域可加性、比较性质等' }
        ]
      },
      {
        id: 'sec-1-ex',
        title: '习题6.1',
        subsections: [
          { id: 'ex-1-1', title: '习题1', exercises: [{ id: 'ex1', title: '计算下列积分', answer: '答案：略' }] }
        ]
      }
    ]
  },
  {
    id: 'chapter-2',
    title: '第二节 二重积分的计算',
    sections: [
      { id: 'sec-2-1', title: '2.1 二重积分的几何意义', subsections: [{ id: 'subsec-2-1-1', title: '曲顶柱体的体积', content: 'V = ∬_D f(x,y)dσ' }] },
      { id: 'sec-2-2', title: '2.2 直角坐标系下二重积分的计算法', subsections: [{ id: 'subsec-2-2-1', title: 'X-型区域', content: '∬_D f(x,y)dσ = ∫_a^b dx ∫_{φ1(x)}^{φ2(x)} f(x,y)dy' }] },
      { id: 'sec-2-3', title: '2.3 极坐标系下二重积分的计算法', subsections: [{ id: 'subsec-2-3-1', title: '极坐标变换', content: 'x = rcosθ, y = rsinθ, dσ = rdrdθ' }] },
      { id: 'sec-2-4', title: '2.4 曲线坐标下二重积分的计算法', subsections: [{ id: 'subsec-2-4-1', title: '一般变量替换', content: '∬_D f(x,y)dσ = ∬_{D\'} f(x(u,v),y(u,v))|J|dudv' }] },
      { id: 'sec-2-ex', title: '习题6.2', subsections: [{ id: 'ex-2-1', title: '习题1', exercises: [{ id: 'ex2', title: '计算下列二重积分', answer: '答案：略' }] }] }
    ]
  },
  {
    id: 'chapter-3',
    title: '第三节 三重积分的计算',
    sections: [
      { id: 'sec-3-1', title: '3.1 化三重积分为单积分与二重积分的累次积分', subsections: [{ id: 'subsec-3-1-1', title: '先一后二法', content: '∭_Ω f(x,y,z)dV = ∬_D dxdy ∫_{z1(x,y)}^{z2(x,y)} f(x,y,z)dz' }] },
      { id: 'sec-3-2', title: '3.2 柱面与球面坐标下三重积分的计算法', subsections: [{ id: 'subsec-3-2-1', title: '柱面坐标', content: 'x = rcosθ, y = rsinθ, z = z, dV = rdrdθdz' }, { id: 'subsec-3-2-2', title: '球面坐标', content: 'x = rsinφcosθ, y = rsinφsinθ, z = rcosφ, dV = r²sinφdrdφdθ' }] },
      { id: 'sec-3-ex', title: '习题6.3', subsections: [{ id: 'ex-3-1', title: '习题1', exercises: [{ id: 'ex3', title: '计算下列三重积分', answer: '答案：略' }] }] }
    ]
  },
  {
    id: 'chapter-4',
    title: '第四节 含参变量的积分与反常重积分',
    sections: [
      { id: 'sec-4-1', title: '4.1 含参变量的积分', subsections: [{ id: 'subsec-4-1-1', title: '含参变量的正常积分', content: 'F(y) = ∫_a^b f(x,y)dx' }] },
      { id: 'sec-4-2', title: '4.2 反常重积分', subsections: [{ id: 'subsec-4-2-1', title: '无界区域上的反常重积分', content: '∬_D f(x,y)dσ = lim_{d→∞} ∬_{D∩B_d} f(x,y)dσ' }] },
      { id: 'sec-4-ex', title: '习题6.4', subsections: [{ id: 'ex-4-1', title: '习题1', exercises: [{ id: 'ex4', title: '讨论下列积分的收敛性', answer: '答案：略' }] }] }
    ]
  },
  {
    id: 'chapter-5',
    title: '第五节 重积分的应用',
    sections: [
      { id: 'sec-5-1', title: '5.1 重积分的微元法', subsections: [{ id: 'subsec-5-1-1', title: '微元法的思想', content: '分割、近似、求和、取极限' }] },
      { id: 'sec-5-2', title: '5.2 应用举例', subsections: [{ id: 'subsec-5-2-1', title: '曲面的面积', content: 'S = ∬_D √(1 + (∂z/∂x)² + (∂z/∂y)²) dσ' }, { id: 'subsec-5-2-2', title: '质心', content: 'x̄ = M_y/M, ȳ = M_x/M, z̄ = M_xy/M' }] },
      { id: 'sec-5-ex', title: '习题6.5', subsections: [{ id: 'ex-5-1', title: '习题1', exercises: [{ id: 'ex5', title: '求下列曲面的面积', answer: '答案：略' }] }] }
    ]
  },
  {
    id: 'chapter-6',
    title: '第六节 第一型线积分与面积分',
    sections: [
      { id: 'sec-6-1', title: '6.1 第一型线积分', subsections: [{ id: 'subsec-6-1-1', title: '定义与计算', content: '∫_L f(x,y)ds = ∫_α^β f(x(t),y(t))√(x\'(t)² + y\'(t)²)dt' }] },
      { id: 'sec-6-2', title: '6.2 第一型面积分', subsections: [{ id: 'subsec-6-2-1', title: '定义与计算', content: '∬_Σ f(x,y,z)dS = ∬_D f(x,y,z(x,y))√(1 + z_x² + z_y²)dσ' }] },
      { id: 'sec-6-ex', title: '习题6.6', subsections: [{ id: 'ex-6-1', title: '习题1', exercises: [{ id: 'ex6', title: '计算下列第一型线积分', answer: '答案：略' }] }] }
    ]
  },
  {
    id: 'chapter-7',
    title: '第七节 第二型线积分与面积分',
    sections: [
      { id: 'sec-7-1', title: '7.1 场的概念', subsections: [{ id: 'subsec-7-1-1', title: '数量场与向量场', content: '数量场：u(M)；向量场：A(M) = (P(M),Q(M),R(M))' }] },
      { id: 'sec-7-2', title: '7.2 第二型线积分', subsections: [{ id: 'subsec-7-2-1', title: '定义与计算', content: '∫_L Pdx + Qdy = ∫_α^β (P(x(t),y(t))x\'(t) + Q(x(t),y(t))y\'(t))dt' }] },
      { id: 'sec-7-3', title: '7.3 第二型面积分', subsections: [{ id: 'subsec-7-3-1', title: '定义与计算', content: '∬_Σ Pdydz + Qdzdx + Rdxdy' }] },
      { id: 'sec-7-ex', title: '习题6.7', subsections: [{ id: 'ex-7-1', title: '习题1', exercises: [{ id: 'ex7', title: '计算下列第二型线积分', answer: '答案：略' }] }] }
    ]
  },
  {
    id: 'chapter-8',
    title: '第八节 各种积分的联系及其在场论中的应用',
    sections: [
      { id: 'sec-8-1', title: '8.1 Green公式', subsections: [{ id: 'subsec-8-1-1', title: 'Green公式', content: '∮_L Pdx + Qdy = ∬_D (∂Q/∂x - ∂P/∂y)dσ' }] },
      { id: 'sec-8-2', title: '8.2 平面线积分与路径无关的条件', subsections: [{ id: 'subsec-8-2-1', title: '四个等价条件', content: '∂Q/∂x = ∂P/∂y，积分与路径无关等' }] },
      { id: 'sec-8-3', title: '8.3 Gauss公式与散度', subsections: [{ id: 'subsec-8-3-1', title: 'Gauss公式', content: '∯_Σ Pdydz + Qdzdx + Rdxdy = ∭_Ω (∂P/∂x + ∂Q/∂y + ∂R/∂z)dV' }, { id: 'subsec-8-3-2', title: '散度', content: 'div A = ∂P/∂x + ∂Q/∂y + ∂R/∂z' }] },
      { id: 'sec-8-4', title: '8.4 Stokes公式与旋度', subsections: [{ id: 'subsec-8-4-1', title: 'Stokes公式', content: '∮_Γ Pdx + Qdy + Rdz = ∬_Σ (∂R/∂y - ∂Q/∂z)dydz + ...' }, { id: 'subsec-8-4-2', title: '旋度', content: 'rot A = (∂R/∂y - ∂Q/∂z, ∂P/∂z - ∂R/∂x, ∂Q/∂x - ∂P/∂y)' }] },
      { id: 'sec-8-5', title: '8.5 几种重要的特殊向量场', subsections: [{ id: 'subsec-8-5-1', title: '保守场', content: '无旋场、有势场、保守场的关系' }] },
      { id: 'sec-8-ex', title: '习题6.8', subsections: [{ id: 'ex-8-1', title: '习题1', exercises: [{ id: 'ex8', title: '利用Green公式计算下列积分', answer: '答案：略' }] }] },
      { id: 'sec-8-final', title: '第6章习题', subsections: [{ id: 'final-ex', title: '综合练习题', exercises: [{ id: 'final1', title: '综合题1', answer: '答案：略' }] }] }
    ]
  }
];

export default chapters;
