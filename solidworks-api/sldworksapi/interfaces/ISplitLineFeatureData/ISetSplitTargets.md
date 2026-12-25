---
type: method
interface: ISplitLineFeatureData
member: ISetSplitTargets
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# ISplitLineFeatureData.ISetSplitTargets

Sets the faces or bodies to split.

## Signature

```csharp
void ISetSplitTargets(System.Int32 Count, ref System.Object DispArr)
```

## Parameters

- `Count` (System.Int32): Number of faces or bodies to split
- `DispArr` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of faces or bodies to split

  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitLineFeatureData.GetSplitTargetsCount`
- `ISplitLineFeatureData.IGetSplitTargets`
- `ISplitLineFeatureData.SplitTargets`
- `ISplitLineFeatureData.SplitAll`
