---
type: method
interface: IFeatureManager
member: FinishCornerRelief
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
---

# IFeatureManager.FinishCornerRelief

Creates a sheet metal corner relief feature.

## Signature

```csharp
Feature FinishCornerRelief()
```

## Return Value

IFeature

## Remarks

Before calling this method, call:
1. IModelDocExtension::SelectByID2 with Mark = 0 and Append = true to select the sheet metal body in which to create a corner relief feature.
2. IModelDocExtension::SelectByID2 with Mark = 4 and Append = true to select two faces that form a bend corner.
3. Call IFeatureManager::AddCornerReliefCorner to add the corner to the corner relief feature.
4. Call IFeatureManager::AddCornerReliefType to specify the corner relief for the corner.
5. Repeat steps 2 - 4 to add another corner to the corner relief feature.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Create Corner Relief Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Corner_Relief_Feature_Example_CSharp.htm)
- [Create Corner Relief Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Corner_Relief_Feature_Example_VB.htm)
- [Create Corner Relief Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Corner_Relief_Feature_Example_VBNET.htm)

## See Also

- `IFlatPatternFeatureData`
