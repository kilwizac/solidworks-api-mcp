---
type: method
interface: ICircularPatternFeatureData
member: GetTransform
returns: MathTransform
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# ICircularPatternFeatureData.GetTransform

Gets the transform for the specified instance of this circular-pattern feature.

## Signature

```csharp
MathTransform GetTransform(System.Int32 Instance)
```

## Parameters

- `Instance` (System.Int32): Index of one repeating element in this pattern (see Remarks)

## Return Value

Transform

## Remarks

1 <= Instance <= ICircularPatternFeatureData::TotalInstances

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get Transform for Each Circular Pattern Instance (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Transform_for_Each_Circular_Pattern_Instance_Example_CSharp.htm)
- [Get Transform for Each Circular Pattern Instance (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Transform_for_Each_Circular_Pattern_Instance_Example_VBNET.htm)
- [Get Transform for Each Circular Pattern Instance (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Transform_for_Each_Circular_Pattern_Instance_Example_VB.htm)
