---
type: property
interface: ICoreFeatureData
member: EndCondition
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: false
---

# ICoreFeatureData.EndCondition

Gets or sets the end condition in the specified direction for this core feature.

## Signature

```csharp
System.Int32 EndCondition(System.Int32 Index) {get; set;}
```

## Parameters

- `Index` (System.Int32): Direction of end conditions as defined in swCoreFeatureDirection_e

## Return Value

Type of end conditions as defined in swEndConditions_e (see Remarks)

## Remarks

Valid end conditions are swEndConditions_e:
- swEndCondBlind
- swEndCondThroughAll
- swEndCondThroughNext

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get Core Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Core_Feature_Example_CSharp.htm)
- [Get Core Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Core_Feature_Example_VBNET.htm)
- [Get Core Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Core_Feature_Example_VB.htm)
