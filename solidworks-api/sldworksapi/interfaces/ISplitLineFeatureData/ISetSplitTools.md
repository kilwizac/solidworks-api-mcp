---
type: method
interface: ISplitLineFeatureData
member: ISetSplitTools
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# ISplitLineFeatureData.ISetSplitTools

Sets the tools used to make the split.

## Signature

```csharp
void ISetSplitTools(System.Int32 Count, ref System.Object DispArr)
```

## Parameters

- `Count` (System.Int32): Number of tools used to make the split
- `DispArr` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of tools used to make the split (see Remarks)

  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Remarks

Reference planes, planar model faces, and bodies are valid tools for a split.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitLineFeatureData.GetSplitToolsCount`
- `ISplitLineFeatureData.IGetSplitTools`
- `ISplitLineFeatureData.SplitTools`
