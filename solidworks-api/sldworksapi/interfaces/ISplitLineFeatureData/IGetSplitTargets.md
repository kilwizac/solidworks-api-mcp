---
type: method
interface: ISplitLineFeatureData
member: IGetSplitTargets
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# ISplitLineFeatureData.IGetSplitTargets

Gets the faces or bodies to split.

## Signature

```csharp
System.Object IGetSplitTargets(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of faces or bodies to split

## Return Value

- in-process, unmanaged C++: Pointer to an array of faces or bodies to split

- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Call ISplitLineFeatureData::GetSplitTargetsCount before calling this method to determine the size of the array for this method.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitLineFeatureData.ISetSplitTargets`
- `ISplitLineFeatureData.SplitTargets`
- `ISplitLineFeatureData.SplitAll`
