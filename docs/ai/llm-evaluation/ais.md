---
title: "AIS"
description: "LLM Evaluation: AIS (Attributable to Identified Sources), the evaluation framework of Rashkin et al. (2023) for whether generated text is supported by its cited source; terms quoted from the paper."
ms.date: 2026-12-06
---

# AIS

## Glossary

| Term | Definition | 中文翻译 | Source |
|---|---|---|---|
| **AIS (Attributable to Identified Sources)**<br>AIS（可归因于已标明来源） | "To this end, we present **an evaluation framework**, Attributable to Identified Sources (AIS), stipulating that **NLG output pertaining to the external world** is to be **verified against an independent, provided source**." | 为此，我们提出一个**评测框架**，即可归因于已标明来源（AIS），它规定**涉及外部世界的自然语言生成输出**要**对照一个独立的、给出的来源加以核实**。 | [Rashkin et al., 2023, Abstract, p. 778](https://aclanthology.org/2023.cl-4.2.pdf#page=2) |
| **Attribution**<br>归因 | "In this article, we develop **a framework for the evaluation of attribution**, by which we mean **the accurate use of source documents** to support generated text." | 本文提出一个**评测归因的框架**；所谓归因，指**准确地使用来源文档**来支撑生成的文本。 | [Rashkin et al., 2023, section 1, para. 1, p. 778](https://aclanthology.org/2023.cl-4.2.pdf#page=2) |
| **Standalone Proposition**<br>独立命题 | "A standalone proposition is **a declarative sentence** that is **interpretable once a time of interpretation t has been specified**." | 独立命题是一个**陈述句**，**一旦指定了解释时间 t 就能被理解**。 | [Rashkin et al., 2023, section 3.1, Definition 1, p. 782](https://aclanthology.org/2023.cl-4.2.pdf#page=6) |
| **Attributable**<br>可归因 | "A pair (s, t) is attributable to a set of parts P of some underlying corpus K iff: **A generic hearer will, with a chosen level of confidence, affirm the following statement**: “**According to P, s**”, where s is interpreted relative to time t." | 一对 (s, t) 可归因于某个底层语料库 K 的一组片段 P，当且仅当：**一个一般听者会以选定的置信水平认同下面这句话**：“**根据 P，s**”，其中 s 按时间 t 来理解。 | [Rashkin et al., 2023, section 3.1, Definition 2, p. 782](https://aclanthology.org/2023.cl-4.2.pdf#page=6) |
| **Generic Hearer**<br>一般听者 | (context) "Remark: In defining AIS we use **the idea of the generic hearer**, which is **a theoretical idealization**, for convenience." | （语境）说明：定义 AIS 时，为方便起见我们使用**一般听者这个概念**，它是**一种理论上的理想化**。 | [Rashkin et al., 2023, section 3.1, Remark, p. 782](https://aclanthology.org/2023.cl-4.2.pdf#page=6) |
| **Fully Attributable**<br>完全可归因 | "Yes, fully attributable. **All of the information in the system response** is **supported by the document**." | 是，完全可归因。**系统回答中的全部信息**都**得到文档的支持**。 | [Rashkin et al., 2023, Appendix B, Attribution, p. 818](https://aclanthology.org/2023.cl-4.2.pdf#page=42) |
| **Not Fully Attributable**<br>不完全可归因 | "No, not fully attributable. The response contains **any amount of information that is not supported by the document** (including responses that are **only partially or not at all supported**)." | 否，不完全可归因。回答中含有**任何数量的不被文档支持的信息**（包括**只得到部分支持或完全没有支持**的回答）。 | [Rashkin et al., 2023, Appendix B, Attribution, p. 818](https://aclanthology.org/2023.cl-4.2.pdf#page=42) |

## References

Rashkin, H., Nikolaev, V., Lamm, M., Aroyo, L., Collins, M., Das, D., Petrov, S., Tomar, G. S., Turc, I., & Reitter, D. (2023). Measuring attribution in natural language generation models. *Computational Linguistics, 49*(4), 777–840. <https://doi.org/10.1162/coli_a_00486>
