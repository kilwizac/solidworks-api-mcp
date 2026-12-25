---
type: method
interface: ISplitBodyFeatureData
member: IGetSplitBodies
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# ISplitBodyFeatureData.IGetSplitBodies

Gets the split bodies for this Split feature.

## Signature

```csharp
void IGetSplitBodies(System.Int32 Count, out Body2 BodyArr, out System.String PathArr, out System.Boolean FlagArr)
```

## Parameters

- `Count` (System.Int32): Number of split bodies (see Remarks)
- `BodyArr` (Body2):

  - in-process, unmanaged C++: Pointer to an array of split bodies

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `PathArr` (System.String):

  - in-process, unmanaged C++: Pointer to an array of paths and file names of part documents to which to save BodyArr bodies

  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.
- `FlagArr` (System.Boolean):

  - in-process, unmanaged C++: Pointer to an array of booleans indicating whether corresponding BodyArr body is removed from the original part; true if removed, false if not
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ISplitBodyFeatureData::GetSplitBodiesCount to determine the value for Count. Call this method before calling ISplitBodyFeatureData::SetSplitBodies2 to change which split bodies to include in this Split feature.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitBodyFeatureData.GetSplitBodies`
- `IFeatureManager.PreSplitBody2`
- `IFeatureManager.PostSplitBody`
