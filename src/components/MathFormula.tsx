import React from 'react';
import { InlineMath, BlockMath } from 'react-katex';

interface MathFormulaProps {
  formula: string;
  block?: boolean;
}

const MathFormula: React.FC<MathFormulaProps> = ({ formula, block = false }) => {
  return block ? <BlockMath math={formula} /> : <InlineMath math={formula} />;
};

export default MathFormula;
