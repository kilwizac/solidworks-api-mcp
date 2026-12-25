---
type: method
interface: IFeatureManager
member: PreSplitBody2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features, geometry]
---

# IFeatureManager.PreSplitBody2

Gets all of the bodies created by splitting a part.

## Signature

```csharp
System.Object PreSplitBody2()
```

## Return Value

Array of bodies that result from splitting a part (see Remarks)

## Remarks

The difference between this method and the now obsolete IFeatureManager::PreSplitBody is that this method supports the splitting of surfaces.

To create a Split feature:
1. Select the cutting tools to use to split the part into multiple bodies.
2. Call this method to get all of the split bodies.
3. Create the Split feature using IFeatureManager::PostSplitBody.

To find out whether the bodies in a Split feature are consumed, use ISplitBodyFeatureData::Consume.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Create Split Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Split-body_Feature_Example_VB.htm)
- [Create Split Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Split-body_Feature_Example_VBNET.htm)
- [Create Split Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Split-body_Feature_Example_CSharp.htm)

## See Also

- `ISplitBodyFeatureData.GetSplitBodies`
- `ISplitBodyFeatureData.SetSplitBodies2`
