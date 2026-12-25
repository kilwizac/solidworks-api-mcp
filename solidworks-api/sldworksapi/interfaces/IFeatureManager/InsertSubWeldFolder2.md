---
type: method
interface: IFeatureManager
member: InsertSubWeldFolder2
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IFeatureManager.InsertSubWeldFolder2

Creates a sub weld folder feature containing the specified weldment bodies.

## Signature

```csharp
Feature InsertSubWeldFolder2(System.Object BodyArray)
```

## Parameters

- `BodyArray` (System.Object): Array of Body2 objects

## Return Value

IFeature

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Insert Weldment Features (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Features_Example_VB.htm)
- [Insert Weldment Features (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Features_Example_VBNET.htm)
- [Insert Weldment Features (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Weldment_Features_Example_CSharp.htm)

## See Also

- `IFeatureManager.InsertSubWeldFolder`
