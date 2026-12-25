---
type: enum
name: swDimXpertMaterialConditionModifier_e
docset: swdimxpert
member_count: 5
categories: [constants]
---

# swDimXpertMaterialConditionModifier_e

DimXpert material condition modifiers.

## Values

| Member | Value | Description |
|---|---|---|
| `swDimXpertMaterialConditionModifier_unknown` | 0 |  |
| `swDimXpertMCM_LMC` | 1 | Least material condition |
| `swDimXpertMCM_MMC` | 2 | Maximum material condition |
| `swDimXpertMCM_NoMCM` | 3 | No material condition modifier |
| `swDimXpertMCM_RFS` | 4 | Regardless of feature size |

## Remarks

The material condition modifiers of this enumeration can be applied to the tolerance or datums of a geometric tolerance to set the least, maximum, and RFS material conditions for a feature. MMC, LMC, and RFS can be applied only to features of size, such as holes. Material condition modifiers of geometric tolerances are set by clicking the Geometric Tolerances icon on the DimXpert tool bar and selecting MCM symbols that map to the members of this enumeration as follows:

| DimXpert MCM Symbol | Enumeration member |
|---|---|
| L | swDimXpertMCM_LMC |
| M | swDimXpertMCM_MMC |
| (blank) | swDimXpertMCM_NoMCM |
| S | swDimXpertMCM_RFS |
