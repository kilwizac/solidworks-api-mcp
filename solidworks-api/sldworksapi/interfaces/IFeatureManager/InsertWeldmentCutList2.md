---
type: method
interface: IFeatureManager
member: InsertWeldmentCutList2
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IFeatureManager.InsertWeldmentCutList2

Inserts a cut-list-item folder feature containing the specified weldment bodies.

## Signature

```csharp
Feature InsertWeldmentCutList2(System.Object Bodies)
```

## Parameters

- `Bodies` (System.Object): Array of Body2 objects

## Return Value

IFeature

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Insert Weldment Cut List Example #2 (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Cut_List2_Example_VB.htm)
- [Insert Weldment Cut List Example #2 (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Cut_List2_Example_VBNET.htm)
- [Insert Weldment Cut List Example #2 (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Cut_List2_Example_CSharp.htm)

## See Also

- `IWeldmentCutListFeature`
- `IFeatureManager.InsertWeldmentCutList`
