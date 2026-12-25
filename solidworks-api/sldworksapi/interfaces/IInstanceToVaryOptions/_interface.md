---
type: interface
interface: IInstanceToVaryOptions
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
---

# IInstanceToVaryOptions

Allows access to options for varying the dimensions and locations of instances in patterns for parts.

## Remarks

This interface is valid only if ILinearPatternFeatureData::InstancesToVary or ICircularPatternFeatureData::InstancesToVary is true.

For more information about the Instance to Vary option, see the SOLIDWORKS Help > Parts and Features > Features > Patterns and Mirroring > Control and Modify Patterns > Varying Dimension Patterns topic.

## Availability

Listed as new in SOLIDWORKS 2021 SP0 by the release notes.

## Examples

- [Vary Linear Pattern Instances (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Vary_Linear_Pattern_Instances_Example_VBNET.htm)
- [Vary Linear Pattern Instances (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Vary_Linear_Pattern_Instances_Example_CSharp.htm)
- [Example on the help page of IInstanceToVaryOptions](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IInstanceToVaryOptions.html)

## Accessors

- `ICircularPatternFeatureData.GetInstanceToVaryOptions`
- `ILinearPatternFeatureData.GetInstanceToVaryOptions`
