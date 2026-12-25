---
type: method
interface: IFeatureManager
member: AddCornerReliefCorner
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
---

# IFeatureManager.AddCornerReliefCorner

Adds the bend corner of two selected faces of a sheet metal body to the set of corners to which to apply a corner relief.

## Signature

```csharp
System.Int32 AddCornerReliefCorner()
```

## Return Value

Index of corner to which to apply the corner relief; used by IFeatureManager::AddCornerReliefType

## Remarks

To create a corner relief feature:
1. Call IModelDocExtension::SelectByID2 with Mark = 0 and Append = true to select the sheet metal body in which to create a corner relief feature.
2. Call IModelDocExtension::SelectByID2 with Mark = 4 and Append = true to select two faces that form a bend corner.
3. Call this method to add the corner to the corner relief feature.
4. Call IFeatureManager::AddCornerReliefType to specify the corner relief for the corner.
5. Repeat steps 2 - 4 to add another corner to the corner relief feature.
6. Call IFeatureManager::FinishCornerRelief.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Create Corner Relief Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Corner_Relief_Feature_Example_CSharp.htm)
- [Create Corner Relief Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Corner_Relief_Feature_Example_VB.htm)
- [Create Corner Relief Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Corner_Relief_Feature_Example_VBNET.htm)

## See Also

- `IFlatPatternFeatureData`
