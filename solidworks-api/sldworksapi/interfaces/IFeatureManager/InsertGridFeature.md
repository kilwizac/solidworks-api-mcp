---
type: method
interface: IFeatureManager
member: InsertGridFeature
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [features]
---

# IFeatureManager.InsertGridFeature

Inserts a Grid System feature.

## Signature

```csharp
Feature InsertGridFeature(System.Object HeightDoubles)
```

## Parameters

- `HeightDoubles` (System.Object): Array of doubles specifying distances between Grid System levels

## Return Value

IFeature

## Remarks

The number of elements in HeightDoubles determines the number of levels in this Grid System feature.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Insert Grid System Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Grid_System_Feature_Example_CSharp.htm)
- [Insert Grid System Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Grid_System_Feature_Example_VBNET.htm)
- [Insert Grid System Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Grid_System_Feature_Example_VB.htm)
